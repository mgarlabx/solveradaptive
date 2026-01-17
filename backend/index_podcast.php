<?php
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, OPTIONS');

// Parse JSON input from request body
$json = file_get_contents('php://input');
$data = json_decode($json, true);
$input = $data['input'] ?? 'N/A';
$id_student = $data['id_student'] ?? 'N/A';
$id_module = $data['id_module'] ?? 'N/A';

// --- Configuration ---
include 'config.php';
    
$data = [
    'model' => "gpt-5.2",
    'input' => $input,
];


// --- Gerando o texto do podcast ---

$ch = curl_init('https://api.openai.com/v1/responses');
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

// Decode the response
$decoded = json_decode($response, true);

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


// --- Convertendo o texto em áudio ---

$ch = curl_init('https://api.openai.com/v1/audio/speech');
curl_setopt_array($ch, [
    CURLOPT_POST => true,
    CURLOPT_HTTPHEADER => [
        'Authorization: Bearer ' . $openai_api_key, // from config.php
        'Content-Type: application/json',
    ],
    CURLOPT_POSTFIELDS => json_encode([
        'model' => 'gpt-4o-mini-tts',
        'input' => $text,
        'voice' => 'alloy',
    ]),
    CURLOPT_RETURNTRANSFER => true,
]);

$response = curl_exec($ch);

if (curl_errno($ch)) {
    header('Content-Type: application/json');
    echo json_encode(['error' => curl_error($ch)]);
} else {
    // Cria o diretório podcasts se não existir
    if (!is_dir('podcasts')) {
        mkdir('podcasts', 0755, true);
    }
    
    // Define o nome dos arquivos com a estrutura solicitada
    $fileNameMp3 = "podcasts/podcast_module_{$id_module}_student_{$id_student}.mp3";
        

    // Remove o arquivo existente se houver
    if (file_exists($fileNameMp3)) {
        unlink($fileNameMp3);
    }
    // Salva o arquivo MP3 no servidor
    $savedMp3 = file_put_contents($fileNameMp3, $response);
    
  
    // Retorna resposta JSON com o ID do arquivo e o conteúdo gerado
    header('Content-Type: application/json');
    if ($savedMp3 !== false && $savedTxt !== false) {
        echo json_encode([
            'id_file' => "podcast_module_{$id_module}_student_{$id_student}.mp3",
            'content' => $text
        ]);
    } else {
        echo json_encode([
            'id_file' => null,
            'content' => null
        ]);
    }
}

curl_close($ch);

