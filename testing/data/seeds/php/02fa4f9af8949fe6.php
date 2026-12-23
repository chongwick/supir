<?php
try {
    function foo($bar) { }
    foo();
} catch (\Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

try {
    function bar($foo, $bar) { }
    bar(1);
} catch (\Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

function bat(int $foo, string $bar) { }

try {
    bat(123);
} catch (\Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

try {
    bat("123");
} catch (\Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}
?>
