<?php
$subject = array_fill(0, 200, str_repeat("\x01", 20000));
json_encode($subject, JSON_PARTIAL_OUTPUT_ON_ERROR);
?>
