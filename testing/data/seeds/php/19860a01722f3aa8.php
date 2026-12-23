<?php

function test(array &$foo = []) {
}

try {
    $bar = 42;
    test($bar);
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

?>
