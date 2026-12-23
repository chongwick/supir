<?php

readonly class Foo {
    public int $bar;
    public readonly int $baz;
}

echo new ReflectionClass(Foo::class);

?>
