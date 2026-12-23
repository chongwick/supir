<?php

enum Foo: int {
    case Bar = 0;
}

$reflection = new ReflectionProperty(Foo::class, 'value');

try {
    $reflection->setValue(Foo::Bar, 1);
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

var_dump(Foo::Bar->value);

?>
