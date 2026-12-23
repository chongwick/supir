<?php

readonly class Foo
{
    public function __construct(
        public int $bar
    ) {}
}

$foo = new Foo(1);

try {
    $foo->bar = 2;
} catch (Throwable $exception) {
    echo $exception::class, ': ', $exception->getMessage(), "\n";
}

?>
