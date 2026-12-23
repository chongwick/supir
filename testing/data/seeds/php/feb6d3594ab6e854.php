<?php

class Foo {
    public int $prop;
}

function newFoo() {
    return new Foo();
}

try {
    newFoo()->prop ??= 'foo';
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

?>
