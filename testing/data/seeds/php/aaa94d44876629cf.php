<?php

try {
    sprintf('%$s, %2$s %1$s', "a", "b");
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

try {
    sprintf('%3$s, %2$s %1$s', "a", "b");
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

try {
    sprintf('%2147483648$s, %2$s %1$s', "a", "b");
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

?>
