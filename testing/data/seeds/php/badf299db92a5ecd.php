<?php
class D {
    function __destruct() {
        echo "dtor\n";
    }
}

function test() {
    $a = [PHP_INT_MAX => 1];
    $x = ($a[] = new D);
    var_dump($x);
}

try {
    test();
} catch (Throwable $e) {
    echo $e::class, ": ", $e->getMessage(), "\n";
}
?>
