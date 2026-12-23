<?php

readonly class Foo
{
}

$foo = new Foo();

try {
    $foo->bar = 1;
} catch (Throwable $exception) {
    echo $exception::class, ': ', $exception->getMessage(), "\n";
}

?>
