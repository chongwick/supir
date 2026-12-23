<?php

function foo(): stdClass {
    $a = new stdClass;
    $b = [];
    return [$a, $b];
}

try {
    foo();
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), ' in ', $e->getFile(), ' on line ', $e->getLine(), "\n";
}

?>
