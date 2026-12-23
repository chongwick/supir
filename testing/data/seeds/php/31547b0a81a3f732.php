<?php

$str = str_repeat('a', 100*1024*1024);

var_dump(chunk_split($str, 1024*1024*1024, $str));

?>
