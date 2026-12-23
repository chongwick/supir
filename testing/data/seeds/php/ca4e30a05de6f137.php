<?php

class A {}
try {
    new ReflectionParameter([
        A::class,
        new class { public function __toString() { return 'method'; } }
    ], 'param');
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

?>
