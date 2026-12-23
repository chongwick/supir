<?php

class D {}
class C {
    public function __construct(public $a) {}
}

function f($x = new C(a: new D, a: new D)) {}

try {
    f();
} catch (Error $e) {
    echo $e::class, ": ", $e->getMessage(), "\n";
}

?>
