<?php

$depth = 1024;
$nested = str_repeat('{"o":', $depth) . '{"o":null}' . str_repeat('}', $depth);
$elems = '"o0":'.$nested;
for ($i = 0; $i < 256; $i++) {
    $elems .= ',"o'.$i.'":'.$nested;
}
$json = '{' . $elems . '}';
var_dump(json_decode($json, associative: true, depth: $depth+3));
var_dump(json_last_error_msg());
?>
