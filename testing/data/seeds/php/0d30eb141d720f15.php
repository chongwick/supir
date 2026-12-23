<?php

class Foo {
    public static function test() {
        self::$property = new self;
    }
}

try {
    Foo::test();
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

?>
