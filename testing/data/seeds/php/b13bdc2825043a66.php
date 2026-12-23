<?php

class A {
}

class B extends A {
    public $prop;
}

class C extends B {}

class D {}

function test($obj) {
    $r = new ReflectionProperty('B', 'prop');
    try {
        var_dump($r->isWritable(null, $obj));
    } catch (Exception $e) {
        echo $e::class, ': ', $e->getMessage(), "\n";
    }
}

test(new A);
test(new B);
test(new C);
test(new D);

?>
