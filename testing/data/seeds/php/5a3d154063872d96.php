<?php

function test(array... $args) {
    var_dump($args);
}

try {
    test([0], [1], 2);
} catch(Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

?>
