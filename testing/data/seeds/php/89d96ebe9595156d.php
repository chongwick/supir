<?php

// Existing break chars in str cause the initialize allocation to be too short.
// OOM while extending string.
$str = str_repeat("\r\n", 2*1024*1024);
wordwrap($str, strlen($str), "\r\n", false);

?>
