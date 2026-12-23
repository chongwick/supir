<?php
class D {
    function __destruct() {
        echo "dtor\n";
    }
}

function test() {
    $a = [PHP_INT_MAX => 1];
    $a[] = new D;
}

try {
    test();
} catch (Throwable $e) {
    echo $e::class, ": ", $e->getMessage(), "\n";
}
?>
