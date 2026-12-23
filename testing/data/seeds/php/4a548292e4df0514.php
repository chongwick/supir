<?php

class Foo {
}

readonly class Bar {
}

$foo = new ReflectionClass(Foo::class);
var_dump($foo->isReadOnly());
var_dump(($foo->getModifiers() & ReflectionClass::IS_READONLY) != 0);

$bar = new ReflectionClass(Bar::class);
var_dump($bar->isReadOnly());
var_dump(($bar->getModifiers() & ReflectionClass::IS_READONLY) != 0);

?>
