<?php
// --- Validate id_program ---
$id_program = isset($body['id_program']) ? $body['id_program'] : null;
if ($id_program === null) {
    http_response_code(400);
    echo json_encode(['error' => 'Invalid Program ID']);
    exit;
}

// --- Fetch authors ---
$sql_authors = "
SELECT 
        tb_area.id AS id_area,
        tb_area.caption AS area,
        tb_author.id AS id_author,
        tb_author.name,
        tb_author.birth_year,
        tb_author.death_year,
        tb_author.country,
        tb_author.biography
    FROM
        tb_author
        INNER JOIN tb_area 
        ON tb_author.id_area = tb_area.id
    WHERE 
        tb_author.__deleted = 0 AND
        tb_area.__deleted = 0 AND
        tb_area.id_program = ?
    ORDER BY 
        tb_author.name
";
$stmt_authors = $conn->prepare($sql_authors);
$stmt_authors->bind_param("i", $id_program);
$stmt_authors->execute();
$result_authors = $stmt_authors->get_result();
$authors = array();
while ($row = $result_authors->fetch_assoc()) {
    $authors[] = $row;
}



// --- Encode and Output JSON ---
echo json_encode(array(
    "authors" => $authors,
));
