<?php
class Foo {
    public int $bar = BAR::BAZ;
}

try {
    $foo = new Foo();
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}
?>
