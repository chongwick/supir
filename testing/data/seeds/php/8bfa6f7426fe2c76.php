<?php

$elems = '0'.str_repeat(',0', 1024*1024);
$json = '[' . $elems . ']';
var_dump(json_decode($json));

?>
