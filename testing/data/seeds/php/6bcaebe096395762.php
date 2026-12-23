<?php

class A {
    public static function invalid($x = new parent) {
    }
}
class B extends A {
    public static function method($x = new self, $y = new parent) {
        var_dump($x, $y);
    }
}

function invalid($x = new self) {}

B::method();

try {
    invalid();
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

try {
    B::invalid();
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

?>
