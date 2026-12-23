<?php

function foo($foo, int ...$bar) {}

try {
    foo(1, []);
} catch (Throwable $exception) {
    echo $exception::class, ': ', $exception->getMessage(), "\n";
}

try {
    foo(1, 1, 1, []);
} catch (Throwable $exception) {
    echo $exception::class, ': ', $exception->getMessage(), "\n";
}

?>
