<?php
function test($a, &$e) {}
try {
    test(e: 42);
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}
?>
