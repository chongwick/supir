<?php

try {
    assert(0 && new class {
    } && new class(42) extends stdclass {
    });
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

?>
