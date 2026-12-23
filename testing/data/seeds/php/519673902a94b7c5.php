<?php

enum Foo: int {
    case Bar = 0;
}

try {
    $bar = Foo::Bar;
    $value = &$bar->value;
    $value = 1;
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

var_dump(Foo::Bar->value);

?>
