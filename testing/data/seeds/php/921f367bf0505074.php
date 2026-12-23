<?php
$subject = str_repeat('a', 6 * 1024 * 1024);
$pattern = '/^' . str_repeat('(', 48) . '.*' . str_repeat(')', 48) . '$/s';
preg_match($pattern, $subject, $matches);
?>
