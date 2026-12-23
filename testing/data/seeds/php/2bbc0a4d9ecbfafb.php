<?php

enum Foo {
    case Bar;
}

enum IntFoo: int {
    case Bar = 0;
}

$foo = Foo::Bar;
try {
    unset($foo->name);
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

$intFoo = IntFoo::Bar;
try {
    unset($intFoo->name);
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}
try {
    unset($intFoo->value);
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

?>
