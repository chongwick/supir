<?php
function test() {
    $x = 1.5;
    $x[0] = $undef;
}
try {
    test();
} catch (Error $e) {
    echo $e::class, ": ", $e->getMessage(), "\n";
}
?>
