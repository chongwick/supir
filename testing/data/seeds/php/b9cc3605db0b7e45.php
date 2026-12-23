<?php

function f() {
    $a = [];
    while (true) {
        $a[] = str_repeat('a', 1024*1024);
    }
}

f();

?>
