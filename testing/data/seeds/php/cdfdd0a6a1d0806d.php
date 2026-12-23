<?php
class Foo {
    private const C1 = "a";
}

try {
    var_dump(constant('Foo::C1'));
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}
?>
