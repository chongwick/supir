<?php

try {
    assert(false && ($a **= 2));
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}
?>
