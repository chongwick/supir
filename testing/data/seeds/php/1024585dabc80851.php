<?php

if (true) {
    function dump($str) {
        var_dump($str);
    }
}

function test() {
    $array = [];
    dump($array[] = 'test');
    dump($array);
}

test();

?>
