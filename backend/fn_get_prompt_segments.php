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
$result_prompt_segments = $stmt_prompt_segments->get_result();
$prompt_segments = array();
while ($row = $result_prompt_segments->fetch_assoc()) {
    $prompt_segments[] = $row;
}



// --- Encode and Output JSON ---
echo json_encode(array(
    "prompt_segments" => $prompt_segments,
));
