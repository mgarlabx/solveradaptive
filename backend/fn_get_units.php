<?php
// --- Validate id_program ---
$id_program = isset($body['id_program']) ? $body['id_program'] : null;
if ($id_program === null) {
    http_response_code(400);
    echo json_encode(['error' => 'Invalid Program ID']);
    exit;
}

// --- Fetch Areas and Units ---
$sql_units = " 
    SELECT
            tb_area.id AS id_area,
            tb_unit.id AS id_unit,
            tb_area.caption AS area,
            tb_unit.caption AS unit,
            tb_unit.summary AS description
        FROM
            tb_area
            INNER JOIN tb_unit 
            ON tb_unit.id_area = tb_area.id
        WHERE
            id_program = ?
            AND tb_area.__deleted = 0
            AND tb_unit.__deleted = 0
        ORDER BY
            tb_area.sort,
            tb_unit.sort
    ";
$stmt_units = $conn->prepare($sql_units);
$stmt_units->bind_param("i", $id_program);
$stmt_units->execute();
$result_units = $stmt_units->get_result();
$units = array();
while ($row = $result_units->fetch_assoc()) {
    $units[] = $row;
}


// --- Encode and Output JSON ---
echo json_encode(array(
    "units" => $units,
));
