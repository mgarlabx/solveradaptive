<?php
// --- Validate id_program ---
$id_program = isset($body['id_program']) ? $body['id_program'] : null;
if ($id_program === null) {
    http_response_code(400);
    echo json_encode(['error' => 'Invalid Program ID']);
    exit;
}

// --- Fetch competency ---
$sql_competency = "
    SELECT 
        id AS id_competency,
        caption AS competency,
        summary AS description,
        vertical
    FROM
        tb_competency
    WHERE 
        __deleted = 0 AND
        id_program = ?
    ORDER BY 
        sort
";
$stmt_competency = $conn->prepare($sql_competency);
$stmt_competency->execute([$id_program]);
$competency = $stmt_competency->fetchAll();



// --- Encode and Output JSON ---
echo json_encode(array(
    "competencies" => $competency,
));