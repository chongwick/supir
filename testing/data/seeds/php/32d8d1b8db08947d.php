<?php

foreach ([2147483648, -2147483649] as $depth) {
    try {
        json_encode([], depth: $depth);
    } catch (Throwable $e) {
        echo $e::class, ': ', $e->getMessage(), "\n";
    }
}

?>
