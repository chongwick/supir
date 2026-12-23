<?php

$ao = new ArrayObject();

try {
    $ao->uasort('not_a_valid_function');
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

?>
