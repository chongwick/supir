<?php
class Foo {
    public true $value;
}

$foo = new Foo();

try {
    $foo->value = false;
} catch (\Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

?>
