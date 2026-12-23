<?php

$strings = [
    "",
    "0",
    "a",
    "A",
    "00",
    "0a",
    "0A",
];

foreach ($strings as $s) {
    try {
        var_dump(str_decrement($s));
    } catch (Throwable $e) {
        echo $e::class, ': ', $e->getMessage(), "\n";
    }
}

?>
