<?php

function f() {
    return 'foo';
}

function test() {
    global ${f()};
    var_dump($foo);
}

test();
$foo = 42;
test();

?>
