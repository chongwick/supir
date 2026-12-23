<?php
set_error_handler(function ($errno, $errstr) {
    throw new Exception($errstr);
});

function make(int $n) {
    return str_repeat("abc", $n);
}

function consume($v) {
    echo "unreachable\n";
}

function test(string $s) {
    consume($s["1x"] ?? "default");
}

try {
    test(make(2));
} catch (Exception $e) {
    echo $e::class, ": ", $e->getMessage(), "\n";
}
?>
