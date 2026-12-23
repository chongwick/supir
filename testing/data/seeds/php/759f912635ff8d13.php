<?php

#[\Attribute]
class A {
    public function __construct() {
        throw new \Exception('Test');
    }
}

class Foo {
    #[A]
    public function bar() {}
}

$rm = new ReflectionMethod(Foo::class, "bar");
$attribute = $rm->getAttributes()[0];

var_dump($attribute->newInstance());
?>
