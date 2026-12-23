<?php

function empty_generator() {
    return;
    yield;
}

$gens = [
    (function() {
        yield;
    })(),
    empty_generator(),
];

foreach ($gens as $gen) {
    $ref = new ReflectionGenerator($gen);
    var_dump($ref->getExecutingLine());
    var_dump($ref->isClosed());
    var_dump($ref->getExecutingLine());
    foreach ($gen as $dummy);
    var_dump($ref->isClosed());
    try {
        var_dump($ref->getExecutingLine());
    } catch (\Throwable $e) {
        echo $e::class, ': ', $e->getMessage(), "\n";
    }

    echo PHP_EOL;
}

?>
