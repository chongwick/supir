<?php

class Adder {
    static function plus1($x) {
        return $x + 1;
    }
}

$array = range(1, 10);

$foo = array_map(Adder::plus1(...), $array);

var_dump($foo);

?>
