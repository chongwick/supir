<?php
set_error_handler(function ($errno, $errstr) {
    throw new Exception($errstr);
});

function make(int $n) {
    return str_repeat("abc", $n);
}

function consume($a, $b) {
    echo "unreachable\n";
}

function test(string $s, string $t) {
    consume($t, isset($s["1x"][0]));
}

try {
    test(make(2), make(3));
} catch (Exception $e) {
    echo $e::class, ": ", $e->getMessage(), "\n";
}
?>
