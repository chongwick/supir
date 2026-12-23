<?php

try {
    assert((fn() => false)());
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

try {
    assert((fn&(int... $args): ?bool => $args[0])(false));
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

?>
