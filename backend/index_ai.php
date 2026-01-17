<?php
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');
header('Content-Type: application/json');

// --- Handle preflight OPTIONS request ---
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

// --- Only allow POST requests --- 
if ($_SERVER['REQUEST_METHOD'] != 'POST') {
	http_response_code(405);
	echo json_encode(['error' => 'Method Not Allowed']);
	exit;
}

// --- Read the raw POST data (body) ---
$bodyData = file_get_contents('php://input');
$body = json_decode($bodyData, true);
if ($body === null) {
	http_response_code(400);
	echo json_encode(['error' => 'Invalid Body']);
	exit;
}

// --- Configuration ---
include 'config.php';
    
include 'fn_ai_responses.php';