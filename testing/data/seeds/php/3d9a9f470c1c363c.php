<?php

function plus1($x) {
    return $x + 1;
}

$array = \range(1, 10);

$foo = array_map(
     plus1(...),
     new \ArrayIterator($array)
);

\var_dump($foo);

?>
