<?php
set_error_handler(function($_, $m) { throw new Exception($m); });
function test() {
    $a = $b;
    X;
}
try {
    test();
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}
?>
