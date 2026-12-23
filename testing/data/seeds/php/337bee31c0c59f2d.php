<?php
set_error_handler(function ($errno, $errstr) {
    $GLOBALS['s'] = null;
    echo $errstr, "\n";
});

function make(int $n) {
    return str_repeat("abc", $n);
}

function test() {
    global $s;
    return $s[$undef] ?? "default";
}

$s = make(2);
var_dump(test());
?>
