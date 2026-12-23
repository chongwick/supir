<?php

function gen() { yield; }

$gen = gen();

try {
    count($gen);
} catch (\Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

?>
