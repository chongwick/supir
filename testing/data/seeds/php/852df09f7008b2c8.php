<?php
class D {
    function __destruct() {
        echo "dtor\n";
    }
}

function test() {
    $a[[]] = new D;
}

try {
    test();
} catch (Throwable $e) {
    echo $e::class, ": ", $e->getMessage(), "\n";
}
?>
