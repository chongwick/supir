<?php

function gen() {
    yield from new stdClass;
}

try {
    gen()->current();
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

?>
