<?php

class A {
    public $prop = 42;
}

function foo($prop = (new A)->prop) {}

function test() {
    try {
        foo();
    } catch (Throwable $e) {
        echo $e::class, ': ', $e->getMessage(), "\n";
    }
}

test();
test();

?>
