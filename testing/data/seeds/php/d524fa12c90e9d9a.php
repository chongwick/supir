<?php
set_error_handler(function ($errno, $errstr) {
    throw new Exception($errstr);
});

class C {
    function __destruct() {
        echo "destruct\n";
    }
}

function g($x, &$y) {}

function test(null $k) {
    $c = new C;
    g($c, $a[$k]);
}

try {
    test(null);
} catch (Exception $e) {
    echo $e::class, ": ", $e->getMessage(), "\n";
}
?>
