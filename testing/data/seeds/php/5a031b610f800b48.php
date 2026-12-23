<?php
$subject = str_repeat("a", 5 * 1024 * 1024);
preg_replace_callback_array(['/^/' => function () use ($subject) { return $subject; }], $subject);
?>
