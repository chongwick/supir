<?php

try {
    array_fill(PHP_INT_MAX, 2, '*');
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}
?>
