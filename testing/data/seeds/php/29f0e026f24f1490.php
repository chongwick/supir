<?php

class Test {
}

$null = null;

try {
    Test::${$null?->foo}->bar;
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

try {
    Test::{$null?->foo}()->bar;
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

?>
