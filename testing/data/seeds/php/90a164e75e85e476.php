<?php
function test() {
    $x = 'ab';
    $x[] = $undef;
}
try {
    test();
} catch (Error $e) {
    echo $e::class, ": ", $e->getMessage(), "\n";
}
?>
