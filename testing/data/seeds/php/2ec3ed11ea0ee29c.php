<?php
$n = 10 * 1024 * 1024;
$json = str_repeat("\x80", $n);
$json[0] = '"';
$json[$n - 1] = '"';
json_decode($json, false, 512, JSON_INVALID_UTF8_SUBSTITUTE);
?>
