<?php
$subject = array_fill(0, 200000, [1, 2, 3]);
json_encode($subject, JSON_PRETTY_PRINT);
?>
