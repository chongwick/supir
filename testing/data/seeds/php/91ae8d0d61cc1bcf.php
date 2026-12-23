<?php

$elems = '{}'.str_repeat(',{}', 1024*1024);
$json = '[' . $elems . ']';
var_dump(json_decode($json));

?>
