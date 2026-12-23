<?php

function plus1($x) {
    return $x + 1;
}

$foo = array_map(plus1(...), [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);

var_dump($foo);

?>
