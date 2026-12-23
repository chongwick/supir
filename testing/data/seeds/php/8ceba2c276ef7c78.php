<?php

$str = "S\xF6kinst\xE4llningar";
$data = [$str, 'abc'];
var_dump(mb_convert_encoding($data, 'UTF-8', 'auto'));
$data = [$str => 'abc', 'abc' => 'def'];
var_dump(mb_convert_encoding($data, 'UTF-8', 'auto'));
$data = ['abc' => $str, 'def' => 'abc'];
var_dump(mb_convert_encoding($data, 'UTF-8', 'auto'));

?>
