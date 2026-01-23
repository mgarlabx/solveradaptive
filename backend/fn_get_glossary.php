<?php
// --- Validate id_program ---
$id_program = isset($body['id_program']) ? $body['id_program'] : null;
if ($id_program === null) {
    http_response_code(400);
    echo json_encode(['error' => 'Invalid Program ID']);
    exit;
}

// --- Fetch glossary ---
$sql_glossary = "
    SELECT 
        tb_area.id AS id_area,
        tb_area.caption AS caption_area,
        tb_glossary.id AS id_glossary,
        tb_glossary.caption AS caption_glossary,
        tb_glossary.summary
    FROM
        tb_glossary
        INNER JOIN tb_area 
        ON tb_glossary.id_area = tb_area.id
    WHERE 
        tb_glossary.__deleted = 0 AND
        tb_area.__deleted = 0 AND
        tb_area.id_program = ?
    ORDER BY 
        tb_glossary.caption
";
$stmt_glossary = $conn->prepare($sql_glossary);
$stmt_glossary->execute([$id_program]);
$glossary = $stmt_glossary->fetchAll();



// --- Encode and Output JSON ---
echo json_encode(array(
    "glossary" => $glossary,
));
