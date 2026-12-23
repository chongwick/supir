<?php

$str = str_repeat('a', 6*1024*1024);
var_dump(wordwrap($str, 80, "\r\n", false));

?>
