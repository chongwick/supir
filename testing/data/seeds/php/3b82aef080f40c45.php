<?php
$subject = str_repeat("a", 2 * 1024 * 1024);
preg_filter('/a/', 'bbbbbbbbbb', $subject);
?>
