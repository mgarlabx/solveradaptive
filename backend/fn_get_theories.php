<?php
// --- Validate id_program ---
$id_program = isset($body['id_program']) ? $body['id_program'] : null;
if ($id_program === null) {
    http_response_code(400);
    echo json_encode(['error' => 'Invalid Program ID']);
    exit;
}

// --- Fetch theories ---
$sql_theories = "
    SELECT 
        tb_area.id AS id_area,
        tb_area.caption AS area,
        tb_theory.id AS id_theory,
        tb_theory.caption AS theory,
        tb_theory.summary AS description
    FROM
        tb_theory
        INNER JOIN tb_area 
        ON tb_theory.id_area = tb_area.id
    WHERE 
        tb_theory.__deleted = 0 AND
        tb_area.__deleted = 0 AND
        tb_area.id_program = ?
    ORDER BY 
        tb_theory.caption
";
$stmt_theories = $conn->prepare($sql_theories);
$stmt_theories->bind_param("i", $id_program);
$stmt_theories->execute();
$result_theories = $stmt_theories->get_result();
$theories = array();
while ($row = $result_theories->fetch_assoc()) {
    $theories[] = $row;
}



// --- Encode and Output JSON ---
echo json_encode(array(
    "theories" => $theories,
));
