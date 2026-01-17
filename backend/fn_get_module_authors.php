<?php
// --- Validate id_program ---
$id_program = isset($body['id_program']) ? $body['id_program'] : null;
if ($id_program === null) {
    http_response_code(400);
    echo json_encode(['error' => 'Invalid Program ID']);
    exit;
}

// --- Fetch module_authors ---
$sql_module_authors = "
    SELECT
        tb_author.id AS id_author,
        tb_module_author.id_module

    FROM
        tb_author
        INNER JOIN tb_area
        ON tb_area.id = tb_author.id_area
        INNER JOIN tb_module_author
        ON tb_module_author.id_author = tb_author.id
    WHERE
        tb_author.__deleted = 0 AND
        tb_area.__deleted = 0 AND
        tb_module_author.__deleted = 0 AND
        tb_area.id_program = ?

";
$stmt_module_authors = $conn->prepare($sql_module_authors);
$stmt_module_authors->bind_param("i", $id_program);
$stmt_module_authors->execute();
$result_module_authors = $stmt_module_authors->get_result();
$module_authors = array();
while ($row = $result_module_authors->fetch_assoc()) {
    $module_authors[] = $row;
}



// --- Encode and Output JSON ---
echo json_encode(array(
    "items" => $module_authors,
));
