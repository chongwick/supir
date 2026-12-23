<?php

function plus1($x) {
    return $x + 1;
}

$array = range(1, 10);

$plus1 = 'plus1';
$foo = array_map($plus1(...), $array);

var_dump($foo);

?>
