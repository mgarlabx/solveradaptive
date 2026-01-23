<?php

// --- Fetch prompt_segments ---
$sql_prompt_segments = "
    SELECT 
        id,
        label,
        content
    FROM
        tb_prompt_segment
    WHERE 
        __deleted = 0
";
$stmt_prompt_segments = $conn->prepare($sql_prompt_segments);
$stmt_prompt_segments->execute();
$prompt_segments = $stmt_prompt_segments->fetchAll();



// --- Encode and Output JSON ---
echo json_encode(array(
    "prompt_segments" => $prompt_segments,
));
