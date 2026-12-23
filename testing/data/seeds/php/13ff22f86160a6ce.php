<?php

function gen() {
    yield;
}

$gen = gen();
try {
    $gen->prop = new stdClass;
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

?>
