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
$stmt_competency->bind_param("i", $id_program);
$stmt_competency->execute();
$result_competency = $stmt_competency->get_result();
$competency = array();
while ($row = $result_competency->fetch_assoc()) {
    $competency[] = $row;
}



// --- Encode and Output JSON ---
echo json_encode(array(
    "competencies" => $competency,
));
