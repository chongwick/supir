<?php
function test() {
    $x = 1.5;
    $x[$undef] = 1;
}
try {
    test();
} catch (Error $e) {
    echo $e::class, ": ", $e->getMessage(), "\n";
}
?>
