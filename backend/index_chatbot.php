<?php
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

// Responder à requisição preflight OPTIONS
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

// Parse input from request (GET or POST JSON)
if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    $id_student = $_GET['id_student'] ?? null;
    $id_module = $_GET['id_module'] ?? null;
    $instructions = $_GET['instructions'] ?? null;
} else {
    $json = file_get_contents('php://input');
    $data = json_decode($json, true);
    $id_student = $data['id_student'] ?? null;
    $id_module = $data['id_module'] ?? null;
    $instructions = $data['instructions'] ?? null;
}

// Validate id_student
if (empty($id_student)) {
    http_response_code(400);
    echo json_encode(['error' => 'id_student is required']);
    exit;
}

// Validate id_module
if (empty($id_module)) {
    http_response_code(400);
    echo json_encode(['error' => 'id_module is required']);
    exit;
}

// Validate instructions
if (empty($instructions)) {
    http_response_code(400);
    echo json_encode(['error' => 'instructions are required']);
    exit;
}

// Create a unique user identifier
$user = "user_" . strval($id_module) . "_" . strval($id_student);

// --- Configuration ---
include 'config.php';

$ch = curl_init();
curl_setopt($ch, CURLOPT_URL, 'https://api.openai.com/v1/chatkit/sessions');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, [
    'Content-Type: application/json',
    'Authorization: Bearer ' . $openai_api_key, // from config.php
    'OpenAI-Beta: chatkit_beta=v1'
]);
curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode([
    'user' => $user,                            
    'workflow' => [
        'id' => $chatkit_workflow_id,
        'state_variables' => [
            'id_student' => strval($id_student),
            'id_module' => strval($id_module),
            'instructions' => strval($instructions)
        ]
    ],
]));
$response = json_decode(curl_exec($ch), true);
curl_close($ch);

if (isset($response['error'])) {
    http_response_code(500);
    echo json_encode(['error' => $response['error']['message']]);
    exit;
}

$CLIENT_SECRET = $response['client_secret'] ?? null;

echo json_encode(['client_secret' => $CLIENT_SECRET]);

