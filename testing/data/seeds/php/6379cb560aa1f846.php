<?php
set_error_handler(function ($errno, $errstr) {
    echo "Warning: $errstr\n";
    $GLOBALS['s'] = null;
});

function make(int $n) {
    return str_repeat("abc", $n);
}

function test() {
    global $s;
    return $s["1x"] ?? "default";
}

$s = make(2);
var_dump(test());
?>
