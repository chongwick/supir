<?php

set_error_handler(function ($errno, $errstr) {
    throw new Exception($errstr);
});

function take_bool(bool $v) {
    echo "take_bool entered\n";
}

function take_string(string $v) {
    echo "take_string entered\n";
}

$nan = fdiv(0, 0);

try {
    take_bool($nan);
} catch (Throwable $e) {
    echo 'bool: ', $e::class, ': ', $e->getMessage(), "\n";
}

try {
    take_string($nan);
} catch (Throwable $e) {
    echo 'string: ', $e::class, ': ', $e->getMessage(), "\n";
}

?>
