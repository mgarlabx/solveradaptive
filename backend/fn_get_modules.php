<?php
// --- Validate id_program ---
$id_program = isset($body['id_program']) ? $body['id_program'] : null;
if ($id_program === null) {
    http_response_code(400);
    echo json_encode(['error' => 'Invalid Program ID']);
    exit;
}

// --- Fetch modules ---
$sql_modules = "
    SELECT 
        tb_module.id AS id_module,
        tb_module.sort,
        tb_module.caption AS module,
        tb_module.hours,
        tb_module.summary,
        tb_module.id_prompt,
        COALESCE(tb_module.challenge, '') AS challenge
    FROM
        tb_module
    WHERE 
        tb_module.__deleted = 0 AND
        tb_module.id_program = ?
    ORDER BY 
        tb_module.sort
";
$stmt_modules = $conn->prepare($sql_modules);
$stmt_modules->bind_param("i", $id_program);
$stmt_modules->execute();
$result_modules = $stmt_modules->get_result();
$modules = array();
while ($row = $result_modules->fetch_assoc()) {
    $modules[] = $row;
}



// --- Encode and Output JSON ---
echo json_encode(array(
    "modules" => $modules,
));
