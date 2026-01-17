<?php
// --- Validate id_program ---
$id_program = isset($body['id_program']) ? $body['id_program'] : null;
if ($id_program === null) {
    http_response_code(400);
    echo json_encode(['error' => 'Invalid Program ID']);
    exit;
}

// --- Fetch module_deliverables ---
$sql_module_deliverables = "
    SELECT 
        tb_module_deliverable.id AS id_deliverable,
        tb_module.id AS id_module
    FROM
        tb_module
        INNER JOIN tb_module_deliverable 
        ON tb_module.id = tb_module_deliverable.id_module
       
    WHERE
        tb_module.__deleted = 0 AND
        tb_module_deliverable.__deleted = 0 AND
        tb_module.id_program = ?
    ORDER BY
        tb_module.sort,
        tb_module_deliverable.sprint
";
$stmt_module_deliverables = $conn->prepare($sql_module_deliverables);
$stmt_module_deliverables->bind_param("i", $id_program);
$stmt_module_deliverables->execute();
$result_module_deliverables = $stmt_module_deliverables->get_result();
$module_deliverables = array();
while ($row = $result_module_deliverables->fetch_assoc()) {
    $module_deliverables[] = $row;
}



// --- Encode and Output JSON ---
echo json_encode(array(
    "items" => $module_deliverables,
));
