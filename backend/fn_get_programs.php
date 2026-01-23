<?php

// --- Fetch programs ---
$sql_programs = "
SELECT
	tb_program.id AS id_program,
	tb_program_type.id AS id_program_type,
	tb_program_type.caption AS program_type,
	tb_program.label,
	tb_program.name,
	tb_program.summary
FROM
	tb_program
	INNER JOIN tb_program_type
	ON tb_program_type.id = tb_program.id_program_type
WHERE
	tb_program.__deleted = 0 AND
	tb_program_type.__deleted = 0

ORDER BY
	tb_program_type.caption,
	tb_program.name
";
$stmt_programs = $conn->prepare($sql_programs);
$stmt_programs->execute();
$programs = $stmt_programs->fetchAll();


// --- Encode and Output JSON ---
echo json_encode(array(
    "programs" => $programs,
));
