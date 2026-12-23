<?php

function getNumber() : int {
    return "foo";
}

try {
    getNumber();
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}
?>
