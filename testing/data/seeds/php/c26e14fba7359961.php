<?php
class D {
    function __destruct() {
        echo "dtor\n";
    }
}

set_error_handler(function ($errno, $errstr) {
    if (!str_starts_with($errstr, "Automatic conversion of false")) {
        throw new Exception($errstr);
    }
});

function id($x) {
    return $x;
}

function test($o) {
    $a = false;
    $a[1.5] = id($o);
}

try {
    test(new D);
} catch (Exception $e) {
    echo $e::class, ": ", $e->getMessage(), "\n";
}
?>
