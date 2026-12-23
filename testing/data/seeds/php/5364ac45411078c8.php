<?php

class Foo {
    public function bar() {}
}

class MyReflectionMethod extends ReflectionMethod {}

$m = MyReflectionMethod::createFromMethodName("Foo::bar");

var_dump($m);

try {
    $m = MyReflectionMethod::createFromMethodName("Foo::baz");
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

?>
