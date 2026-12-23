<?php

enum Foo {
    case Bar;
    case Baz;
}

try {
    match (Foo::Bar) {
        Foo::Baz => 42,
    };
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

?>
