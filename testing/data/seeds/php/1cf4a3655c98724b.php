<?php
$subject = str_repeat("ab", 1024 * 1024);
preg_split('/a/', $subject);
?>
