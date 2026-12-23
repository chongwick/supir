<?php

function f(int $n) {
    if ($n > 0) {
        f($n - 1);
        return;
    }
    debug_backtrace();
}

f(30000);

echo "not reached\n";
?>
