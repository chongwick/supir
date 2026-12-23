<?php
class Foo {
    public false $value;
}

$foo = new Foo();
$foo->value = false;

try {
    $foo->value = true;
} catch (\Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

?>
