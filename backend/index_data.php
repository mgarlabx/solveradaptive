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

// --- Validate Required Fields ---
$resource = isset($body['resource']) ? $body['resource'] : null;
if ($resource === null) {
    http_response_code(400);
    echo json_encode(['error' => 'Invalid Resource']);
    exit;
}

// --- Configuration ---
include 'config.php';
    
// --- Database Connection (SQLite) ---
try {
    $conn = new PDO("sqlite:" . __DIR__ . "/" . $dbfile);
    $conn->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    $conn->setAttribute(PDO::ATTR_DEFAULT_FETCH_MODE, PDO::FETCH_ASSOC);
} catch (PDOException $e) {
    http_response_code(500);
    die(json_encode(array("error" => "Connection failed: " . $e->getMessage())));
}

// --- Route Request to Resource Handler ---
if ($resource === 'get_programs') {
   include 'fn_get_programs.php';

} else if ($resource === 'get_units') {
   include 'fn_get_units.php';
} else if ($resource === 'get_authors') {
   include 'fn_get_authors.php';
} else if ($resource === 'get_theories') {
   include 'fn_get_theories.php';
} else if ($resource === 'get_glossary') {
   include 'fn_get_glossary.php';
} else if ($resource === 'get_competencies') {
   include 'fn_get_competencies.php';
} else if ($resource === 'get_deliverables') {
   include 'fn_get_deliverables.php';
} else if ($resource === 'get_modules') {
   include 'fn_get_modules.php';
} else if ($resource === 'get_module_units') {
   include 'fn_get_module_units.php';
} else if ($resource === 'get_module_authors') {
   include 'fn_get_module_authors.php';
} else if ($resource === 'get_module_theories') {
   include 'fn_get_module_theories.php';
} else if ($resource === 'get_module_glossary') {
   include 'fn_get_module_glossary.php';
} else if ($resource === 'get_module_deliverables') {
   include 'fn_get_module_deliverables.php';


} else if ($resource === 'get_students') {
   include 'fn_get_students.php';
} else if ($resource === 'get_prompts') {
   include 'fn_get_prompts.php';
} else if ($resource === 'get_prompt_segments') {
   include 'fn_get_prompt_segments.php';
} else if ($resource === 'ai_responses') {
   include 'fn_ai_responses.php';
   
} else {
   http_response_code(400);
   echo json_encode(['error' => 'Invalid Resource']);
}

// --- Cleanup ---
$conn = null; // not strictly necessary, but explicitly close the DB connection

