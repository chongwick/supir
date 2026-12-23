<?php

function test(int|string $arg) {}

set_error_handler(function($_, $msg) {
    throw new Exception($msg);
});

try {
    test(0.5);
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

?>
