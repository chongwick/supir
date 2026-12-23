<?php

interface A {}
interface B {}

class Foo implements A, B {}
class Bar implements A {}

function foo(A&B $bar) {
    var_dump($bar);
}

foo(new Foo());

try {
    foo(new Bar());
} catch (\Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

?>
