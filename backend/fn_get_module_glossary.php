<?php
// --- Validate id_program ---
$id_program = isset($body['id_program']) ? $body['id_program'] : null;
if ($id_program === null) {
    http_response_code(400);
    echo json_encode(['error' => 'Invalid Program ID']);
    exit;
}

// --- Fetch module_glossary ---
$sql_module_glossary = "
    SELECT
        tb_glossary.id AS id_glossary,
        tb_module_glossary.id_module
    FROM
        tb_glossary
        INNER JOIN tb_area
        ON tb_area.id = tb_glossary.id_area
        INNER JOIN tb_module_glossary
        ON tb_module_glossary.id_glossary = tb_glossary.id
    WHERE
        tb_glossary.__deleted = 0 AND
        tb_area.__deleted = 0 AND
        tb_module_glossary.__deleted = 0 AND
        tb_area.id_program = ?
    ORDER BY
        tb_glossary.caption
";
$stmt_module_glossary = $conn->prepare($sql_module_glossary);
$stmt_module_glossary->bind_param("i", $id_program);
$stmt_module_glossary->execute();
$result_module_glossary = $stmt_module_glossary->get_result();
$module_glossary = array();
while ($row = $result_module_glossary->fetch_assoc()) {
    $module_glossary[] = $row;
}



// --- Encode and Output JSON ---
echo json_encode(array(
    "items" => $module_glossary,
));
