<?php
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

// Handle preflight request
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

$uploadedFile = reset($_FILES);
$tmpPath = $uploadedFile['tmp_name'] ?? 'N/A';
$fileName = $uploadedFile['name'] ?? 'N/A';
$fileType = $uploadedFile['type'] ?? 'N/A';
$input = $_POST['input'] ?? 'N/A';
$id_module = $_POST['id_module'] ?? 'N/A';
$id_student = $_POST['id_student'] ?? 'N/A';
$sprint = $_POST['sprint'] ?? 'N/A';

// Generate filename for API reference
$newFileName = "deliverable_module_{$id_module}.{$sprint}_student_{$id_student}.pdf";

// Validate temporary file
if ($tmpPath === 'N/A' || !file_exists($tmpPath)) {
    http_response_code(400);
    echo json_encode(['response' => 'No file uploaded']);
    exit;
}

// Check file size (OpenAI has limits - 20MB for files)
$fileSize = filesize($tmpPath);
$maxSize = 20 * 1024 * 1024; // 20MB limit

if ($fileSize > $maxSize) {
    http_response_code(400);
    echo json_encode(['response' => 'File too large. Maximum size is 20MB.']);
    exit;
}

// Read temporary file and encode as base64
$fileContent = file_get_contents($tmpPath);
$base64Content = base64_encode($fileContent);

// --- API parameters for request using base64 ---
include 'config.php';

$model = "gpt-5.2";

$data = [
    'model' => $model,
    'input' => [
        [
            "role" => "user",
            "content" => [
                ["type" => "input_text", "text" => $input],
                [
                    "type" => "input_file",
                    "filename" => $newFileName,
                    "file_data" => "data:application/pdf;base64," . $base64Content
                ]
            ]
        ]
    ],
    'tools' => [
        ['type' => 'web_search']
    ]
];

// --- Call OpenAI API ---
$ch = curl_init('https://api.openai.com/v1/responses');
curl_setopt_array($ch, [
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_POST => true,
    CURLOPT_HTTPHEADER => [
        'Content-Type: application/json',
        'Authorization: Bearer ' . $openai_api_key
    ],
    CURLOPT_POSTFIELDS => json_encode($data),
    CURLOPT_TIMEOUT => 120,
    CURLOPT_CONNECTTIMEOUT => 30
]);
$response = curl_exec($ch);
$httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
$curlError = curl_errno($ch);
curl_close($ch);

// response error handling
if ($curlError) {
    http_response_code(400);
    echo json_encode([
        'response' => 'Error: ' . curl_error($ch),
        'file_size' => $fileSize
    ]);
} else if ($httpCode >= 400) {
    http_response_code($httpCode);
    echo json_encode([
        'response' => 'API returned error code: ' . $httpCode,
        'details' => $response
    ]);
} else {
    // Decode the response
    $decoded = json_decode($response, true);
    
    // Check if the API returned an error
    if (isset($decoded['error'])) {
        http_response_code(400);
        echo json_encode([
            'response' => $decoded['error']['message'] ?? 'API Error',
        ]);
    } else {
        // Extract the text from the nested structure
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
?>
