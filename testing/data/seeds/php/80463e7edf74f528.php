<?php

function test() {
    function f() {}
}

class A {
    public $_;
    public function __clone() {
        test();
    }
}

test();
clone (new ReflectionClass(A::class))->newLazyProxy(fn() => new A);

?>
