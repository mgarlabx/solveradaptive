<?php
// --- Validate id_program ---
$id_program = isset($body['id_program']) ? $body['id_program'] : null;
if ($id_program === null) {
    http_response_code(400);
    echo json_encode(['error' => 'Invalid Program ID']);
    exit;
}

// --- Fetch module_units ---
$sql_module_units = "
    SELECT
        tb_unit.id AS id_unit,
        tb_module_unit.id_module AS id_module
    FROM
        tb_unit
        INNER JOIN tb_area
        ON tb_area.id = tb_unit.id_area
        INNER JOIN tb_module_unit
        ON tb_module_unit.id_unit = tb_unit.id
    WHERE
        tb_unit.__deleted = 0 AND
        tb_area.__deleted = 0 AND
        tb_module_unit.__deleted = 0 AND
        tb_area.id_program = ?
    ORDER BY
        tb_area.sort,
        tb_unit.sort
";
$stmt_module_units = $conn->prepare($sql_module_units);
$stmt_module_units->bind_param("i", $id_program);
$stmt_module_units->execute();
$result_module_units = $stmt_module_units->get_result();
$module_units = array();
while ($row = $result_module_units->fetch_assoc()) {
    $module_units[] = $row;
}



// --- Encode and Output JSON ---
echo json_encode(array(
    "items" => $module_units,
));
