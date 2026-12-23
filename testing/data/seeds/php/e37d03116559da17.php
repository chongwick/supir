<?php
$subject = str_repeat("a", 2 * 1024 * 1024);
preg_match_all('/a/', $subject, $matches);
?>
