<?php

class Foo {
    public static function bar(): never {
        if (false) {
            throw new Exception('bad');
        }
    }
}

try {
    Foo::bar();
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}
?>
