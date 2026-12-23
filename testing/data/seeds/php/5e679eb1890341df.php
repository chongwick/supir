<?php
function test($x) {
    test($x[][$y]);
}
try {
    test([]);
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}
?>
