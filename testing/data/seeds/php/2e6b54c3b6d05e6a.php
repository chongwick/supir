<?php

enum Foo {}

try {
    new Foo();
} catch (\Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

?>
