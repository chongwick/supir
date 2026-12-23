<?php

function gen() {
    $gen = yield;
    try {
        $gen->next();
    } catch (Throwable $e) {
        echo $e::class, ': ', $e->getMessage(), "\n";
    }
    $gen->next();
}

$gen = gen();
$gen->send($gen);
$gen->next();

?>
