<?php
// --- Validate id_program ---
$id_program = isset($body['id_program']) ? $body['id_program'] : null;
if ($id_program === null) {
    http_response_code(400);
    echo json_encode(['error' => 'Invalid Program ID']);
    exit;
}
// --- Fetch students ---
$sql_students = "
    SELECT 
        tb_student.id AS id_student,
        name,
        city,
        level_cognitive,
        level_mathematical,
        level_language,
        level_instrumental,
        survey_answer_1,
        survey_answer_2,
        survey_answer_3,
        survey_answer_4
    FROM
        tb_student
        INNER JOIN tb_program_student
        ON tb_student.id = tb_program_student.id_student
    WHERE 
        tb_student.__deleted = 0 AND
        tb_program_student.__deleted = 0 AND
        tb_program_student.id_program = ?
    ORDER BY 
        name
";
$stmt_students = $conn->prepare($sql_students);
$stmt_students->bind_param("i", $id_program);
$stmt_students->execute();
$result_students = $stmt_students->get_result();
$students = array();
while ($row = $result_students->fetch_assoc()) {
    $students[] = $row;
}



// --- Encode and Output JSON ---
echo json_encode(array(
    "students" => $students,
));
