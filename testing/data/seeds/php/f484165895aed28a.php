<?php

function f() {
    $a = [];
    while (true) {
        array_push($a, str_repeat('a', 1024*1024));
    }
}

f();

?>
