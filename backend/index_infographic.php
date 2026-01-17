<?php
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

// Handle preflight request
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

// Parse JSON input from request body
$json = file_get_contents('php://input');
$data = json_decode($json, true);
$input = $data['input'] ?? 'N/A';
$student_id = $data['student_id'] ?? 'N/A';
$id_module = $data['id_module'] ?? 'N/A';

// Parâmetros opcionais para customização da imagem
$size = $data['size'] ?? '1024x1024'; // 1024x1024, 1536x1024, 1024x1536, auto
$quality = $data['quality'] ?? 'high'; // low, medium, high, auto
$background = $data['background'] ?? 'opaque'; // opaque, transparent

// --- Configuration ---
include 'config.php';

// --- Gerando a imagem usando a Responses API com a ferramenta image_generation ---

$requestData = [
    'model' => 'gpt-5.2',
    'input' => $input,
    'tools' => [
        [
            'type' => 'image_generation',
            'quality' => $quality,
            'size' => $size,
            'background' => $background
        ]
    ]
];

echo json_encode(['body' => $requestData]);
exit;

$ch = curl_init('https://api.openai.com/v1/responses');
curl_setopt_array($ch, [
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_POST => true,
    CURLOPT_HTTPHEADER => [
        'Content-Type: application/json',
        'Authorization: Bearer ' . $openai_api_key // from config.php
    ],
    CURLOPT_POSTFIELDS => json_encode($requestData),
    CURLOPT_TIMEOUT => 360 // 6 minutos de timeout para imagens complexas
]);

$response = curl_exec($ch);

if (curl_errno($ch)) {
    header('Content-Type: application/json');
    echo json_encode(['error' => curl_error($ch)]);
    curl_close($ch);
    exit;
}

curl_close($ch);

// Decode the response
$decoded = json_decode($response, true);

// Extrair a imagem em base64 da resposta
$imageBase64 = null;
$revisedPrompt = null;

$outputs = $decoded['output'] ?? [];
foreach ($outputs as $output) {
    if ($output['type'] === 'image_generation_call') {
        $imageBase64 = $output['result'] ?? null;
        $revisedPrompt = $output['revised_prompt'] ?? null;
        break;
    }
}

if ($imageBase64) {
    // Decodifica a imagem base64
    $imageData = base64_decode($imageBase64);
    
    // Cria o diretório infographics se não existir
    if (!is_dir('infographics')) {
        mkdir('infographics', 0755, true);
    }
    
    // Define o nome do arquivo
    $fileNamePng = "infographics/infographic_module_{$id_module}_student_{$student_id}.png";
    
    // Remove o arquivo existente se houver
    if (file_exists($fileNamePng)) {
        unlink($fileNamePng);
    }

    // Salva o arquivo PNG no servidor
    $savedPng = file_put_contents($fileNamePng, $imageData);
    
    // Retorna resposta JSON com o status
    header('Content-Type: application/json');
    if ($savedPng !== false) {
        echo json_encode([
            'id_file' => "infographic_module_{$id_module}_student_{$student_id}.png"
        ]);
    } else {
        echo json_encode([
            'id_file' => null
        ]);
    }
} else {
    // Erro na geração da imagem
    header('Content-Type: application/json');
    echo json_encode([
        'id_file' => null
    ]);
}
