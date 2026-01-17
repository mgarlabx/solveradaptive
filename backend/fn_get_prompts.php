<?php
// --- Validate id_program ---
$id_program = isset($body['id_program']) ? $body['id_program'] : null;
if ($id_program === null) {
    http_response_code(400);
    echo json_encode(['error' => 'Invalid Program ID']);
    exit;
}

// --- Fetch prompts ---
$sql_prompts = "
    SELECT 
        id as id_prompt,
        id_program,
        part,
        content
    FROM
        tb_prompt
    WHERE 
        __deleted = 0 AND
        (id_program = ? OR id_program IS NULL)
";
$stmt_prompts = $conn->prepare($sql_prompts);
$stmt_prompts->bind_param("i", $id_program);
$stmt_prompts->execute();
$result_prompts = $stmt_prompts->get_result();
$prompts = array();
while ($row = $result_prompts->fetch_assoc()) {
    $prompts[] = $row;
}



// --- Encode and Output JSON ---
echo json_encode(array(
    "prompts" => $prompts,
));
