<?php

class A {
    static iterable $it = [];
    static ?array $a;
}

A::$a = &A::$it;

try {
    A::$it = new ArrayIterator();
} catch (Throwable $e) { echo $e::class, ': ', $e->getMessage(), "\n"; }
var_dump(A::$it);

A::$a = &$a;

A::$it = new ArrayIterator();

try {
    $a = 1;
} catch (Throwable $e) { echo $e::class, ': ', $e->getMessage(), "\n"; }
var_dump($a);

?>
