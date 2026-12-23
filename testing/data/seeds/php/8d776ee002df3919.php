<?php

enum Foo {
    case Bar;
    const Baz = self::Bar;
}

$case = new ReflectionEnumUnitCase(Foo::class, 'Bar');
var_dump($case->getName());
var_dump($case->isPublic());
var_dump($case->getModifiers());

try {
    new ReflectionEnumUnitCase(Foo::class, 'Baz');
} catch (\Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

try {
    new ReflectionEnumUnitCase(Foo::class, 'Qux');
} catch (\Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

try {
    new ReflectionEnumUnitCase([], 'Foo');
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

?>
