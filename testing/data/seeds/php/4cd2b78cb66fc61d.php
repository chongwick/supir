<?php
$subject = str_repeat("\x01", 2 * 1024 * 1024);
json_encode($subject);
?>
