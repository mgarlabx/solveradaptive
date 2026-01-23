<?php
// https://platform.openai.com/docs/api-reference/responses



// ======= MODEL & INPUT (MANDATORY) =============================================================================

// --- Validate model --- the OpenAI model to use
// --- Deactivated as model is now set in config.php
// --- Reactivate if you want to allow model selection via API request
// $model = isset($body['model']) ? $body['model'] : null;
// if (empty($model)) {
//     http_response_code(400);
//     echo json_encode(['error' => 'Inval id Model']);
//     exit;
// }

// --- Validate input --- the prompt or question submitted by the user
$input = isset($body['input']) ? $body['input'] : null;
if (empty($input)) {
    http_response_code(400);
    echo json_encode(['error' => 'Invalid Input']);
    exit;
} else {
    $content = [
        ["type" => "input_text", "text" => $input]
    ];
}




// ======= FILE & IMAGE INPUT (OPTIONAL) ======================================================================

// --- Validate file_input (UPLOADED) --- the uploaded file data
$fileData = isset($body['file_data']) ? $body['file_data'] : null;
$fileType = isset($body['file_type']) ? $body['file_type'] : null;
if (!empty($fileData) && !empty($fileType)) {
    $content[] = [
        "type" => "input_file",
        "file_data" => "data:" . $fileType . ";base64," . $fileData,
    ];
}

// --- Validate image_input (UPLOADED) --- the uploaded image data
$imageData = isset($body['image_data']) ? $body['image_data'] : null;
$imageType = isset($body['image_type']) ? $body['image_type'] : null;
if (!empty($imageData) && !empty($imageType)) {
    $content[] = [
        "type" => "input_image",
        "image_url" => "data:image/" . $imageType . ";base64," . $imageData,
    ];
}


// ======= TOOLS (OPTIONAL) ======================================================================================

$tools = [];

// --- Validate web_search --- 0 or 1 to enable/disable web search tool
$web_search = isset($body['web_search']) ? $body['web_search'] : 0;
if (!in_array($web_search, [0, 1], true)) {
    http_response_code(400);
    echo json_encode(['error' => 'Invalid Web Search (must be 0 or 1)']);
    exit;
} else {
    if ($web_search == 1) {
        $tools[] = ['type' => 'web_search'];
    }
}

// --- Validate file_search (VECTOR STORE) --- the ARRAY of vector store IDs
$file_search = isset($body['file_search']) ? $body['file_search'] : null;
if (!empty($file_search)) {
    $tools[] = [
        'type' => 'file_search',
        'vector_store_ids' => $file_search
    ];
}

// ======= STREAMING (OPTIONAL) =============================================================================
$stream = isset($body['stream']) ? $body['stream'] : 0;
if (!in_array($stream, [0, 1], true)) {
    http_response_code(400);
    echo json_encode(['error' => 'Invalid Stream (must be 0 or 1)']);
    exit;
}
if ($stream == 1) {
    // For streaming responses, we need to set appropriate headers and flush output
    header('Content-Type: text/event-stream');
    header('Cache-Control: no-cache');
    header('Connection: keep-alive');
    ob_implicit_flush(true);
}


// ======= STRUCTURED OUTPUT (OPTIONAL) =============================================================================

// --- Validate schema --- the schema to use for the output
// Currently nested schemas are not supported 
// Only a simple flat object or a list of simple flat objects are implemented so far by this code
// Examples:
//  "schema_type": "list",  // or "object"
//  "schema_item": {
//     "country": "string",
//     "capital": "string",
//     "population": "integer"
// },

$schema = null;
$schema_type = isset($body['schema_type']) ? $body['schema_type'] : 'object';
$schema_item = isset($body['schema_item']) ? $body['schema_item'] : null;

if (!in_array($schema_type, ['list', 'object'], true)) {
    http_response_code(400);
    echo json_encode(['error' => 'Invalid Schema Type (must be list or object)']);
    exit;
}

if (!empty($schema_item)) {

    foreach ($schema_item as $key => $value) {
        $schema_item_properties[$key] = ['type' => $value];
        $schema_item_required[] = $key;
    }
    $schema_item_object = [
        'type' => 'object',
        'properties' => $schema_item_properties,
        'required' => $schema_item_required,
        'additionalProperties' => false,
    ];

    if ($schema_type == 'list') {
        $format = [
            'type' => 'object',
            'properties' => [
                'items_dummy' => [
                    'type' => 'array',
                    'items' => $schema_item_object,
                ]
            ],
            'required' => ['items_dummy'],
            'additionalProperties' => false,
        ];
    } else {
        $format = $schema_item_object;
    }

    $schema = [
        'format' => [
            'type' => 'json_schema',
            'name' => 'schema_dummy', 
            'schema' => $format
        ],
    ];
  
}



// ======= CALL OPENAI API ===================================================================================

// --- Prepare input for API ---
$input = [
    [
        "role" => "user", "content" => $content
    ]
];

// --- Set parameters for API ---
$data = [
    'model' => $model,
    'input' => $input,
];
if (!empty($tools)) $data['tools'] = $tools;
if (!empty($schema)) $data['text'] = $schema;
if ($stream == 1) $data['stream'] = true;

$ch = curl_init('https://api.openai.com/v1/responses');

// FOR DEBUGGING PURPOSES
// echo json_encode([
//     'response' => 'Point 1: ' . $data,
// ]);
// exit;

// --- Call OpenAI API ---
curl_setopt_array($ch, [
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_POST => true,
    CURLOPT_HTTPHEADER => [
        'Content-Type: application/json',
        'Authorization: Bearer ' . $openai_api_key // from config.php
    ],
    CURLOPT_POSTFIELDS => json_encode($data)
]);
$response = curl_exec($ch);
curl_close($ch);



// ======= PROCESS OPENAI API RESPONSE ========================================================================

// response error handling
if (curl_errno($ch)) {
    http_response_code(400);
    echo json_encode(['response' => 'Error: ' . curl_error($ch)]);

} else {

    // FOR DEBUGGING PURPOSES
    // echo json_encode([
    //     'response' => 'Point 2: ' . $response,
    // ]);
    // exit;

    // Decode the response
    $decoded = json_decode($response, true);
    
    // Check if the API returned an error
    if (isset($decoded['error'])) {
        http_response_code(400);
        echo json_encode([
            'response' => $decoded['error']['message'] ?? 'API Error',
        ]);
    } else {
        // Extract the text from the nested structure (equivalent to response.output_text in OpenAI Python SDK)
        $outputs = $decoded['output'] ?? [];
        foreach ($outputs as $output) {
            $to_break = false;
            if ($output['type'] == 'message') {
                if ($output['status'] == 'completed') {
                    $text = $output['content'][0]['text'];
                    $to_break = true;
                }
            }
            if ($to_break) {
                break;
            }
        }
        echo json_encode([
            'response' => $text,
        ]);
    }

}


