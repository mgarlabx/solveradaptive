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
$stmt_prompts->execute([$id_program]);
$prompts = $stmt_prompts->fetchAll();



// --- Encode and Output JSON ---
echo json_encode(array(
    "prompts" => $prompts,
));
