<?php
function f($arg) {
    f();
}
try {
    f();
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}
?>
