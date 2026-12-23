<?php
function test(T &$a) {
}
function gen() {
    yield null;
}
try {
    test(...gen());
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}
?>
