<?php

function by_ref(&$ref) {}
try {
    by_ref($GLOBALS);
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

try {
    by_ref2($GLOBALS);
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}
function by_ref2(&$ref) {}

?>
