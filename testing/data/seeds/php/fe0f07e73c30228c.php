<?php

class Foo
{
    public function __construct(
        public readonly int $bar
    ) {}

    public function __clone()
    {
        $this->bar = 1;
    }
}

$foo = new Foo(0);

var_dump($foo);

try {
    $foo->__clone();
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

try {
    $foo->__clone();
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

var_dump($foo);

?>
