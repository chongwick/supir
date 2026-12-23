<?php

function f(int $n) {
    if ($n > 0) {
        f($n - 1, ...$GLOBALS['args']);
        return;
    }
    debug_backtrace();
}

$args = array_fill(0, 512, 1);
f(680, ...$args);

echo "not reached\n";
?>
