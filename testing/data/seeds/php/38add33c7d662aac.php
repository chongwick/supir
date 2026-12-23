<?php

function test() {
    byVal(func_get_args()[0]);
    try {
        byRef(func_get_args()[0]);
    } catch (Throwable $e) {
        echo $e::class, ': ', $e->getMessage(), "\n";
    }
}

/* Intentionally declared after test() to avoid compile-time checking of ref args. */

function byVal($arg) {
    var_dump($arg);
}

function byRef(&$arg) {
    var_dump($arg);
}

test('y');

?>
