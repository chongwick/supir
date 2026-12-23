<?php

$depth = 1024;
$nested = str_repeat('[', $depth) . str_repeat(']', $depth);
$json = '[' . $nested . str_repeat(','.$nested, 1024) . ']';
var_dump(json_decode($json, depth: $depth+2));

?>
