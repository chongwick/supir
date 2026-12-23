<?php
try {
    // A random DNS Mode
    dns_get_record('php.net', 15263480);
} catch (Throwable $exception) {
    echo $exception::class, ': ', $exception->getMessage(), "\n";
}
try {
    // DNS Mode 0
    $auth = [];
    $additional = [];
    dns_get_record('php.net', 0, $auth, $additional, true);
} catch (Throwable $exception) {
    echo $exception::class, ': ', $exception->getMessage(), "\n";
}
try {
    // A random DNS Mode
    $auth = [];
    $additional = [];
    dns_get_record('php.net', 15263480, $auth, $additional, true);
} catch (Throwable $exception) {
    echo $exception::class, ': ', $exception->getMessage(), "\n";
}
?>
