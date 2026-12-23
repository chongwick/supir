<?php
function test1($a) {
    $a %= 0;
}
function test2($a) {
    $a <<= -1;
}
try {
    test1(1);
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}
try {
    test2(1);
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}
?>
