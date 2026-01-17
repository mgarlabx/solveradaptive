<?php
// --- Validate id_program ---
$id_program = isset($body['id_program']) ? $body['id_program'] : null;
if ($id_program === null) {
    http_response_code(400);
    echo json_encode(['error' => 'Invalid Program ID']);
    exit;
}

// --- Fetch module_theories ---
$sql_module_theories = "
    SELECT
        tb_theory.id AS id_theory,
        tb_module_theory.id_module
    FROM
        tb_theory
        INNER JOIN tb_area
        ON tb_area.id = tb_theory.id_area
        INNER JOIN tb_module_theory
        ON tb_module_theory.id_theory = tb_theory.id
    WHERE
        tb_theory.__deleted = 0 AND
        tb_area.__deleted = 0 AND
        tb_module_theory.__deleted = 0 AND
        tb_area.id_program = ?
    ORDER BY
        tb_theory.caption
";
$stmt_module_theories = $conn->prepare($sql_module_theories);
$stmt_module_theories->bind_param("i", $id_program);
$stmt_module_theories->execute();
$result_module_theories = $stmt_module_theories->get_result();
$module_theories = array();
while ($row = $result_module_theories->fetch_assoc()) {
    $module_theories[] = $row;
}



// --- Encode and Output JSON ---
echo json_encode(array(
    "items" => $module_theories,
));
