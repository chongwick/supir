<?php

/* A variadic is required: extra named args are only accepted by a function
 * that collects them. */
function f(int $n, ...$rest) {
    if ($n > 0) {
        f($n - 1, ...$GLOBALS['named']);
        return;
    }
    debug_backtrace();
}

$named = [];
for ($i = 0; $i < 512; $i++) {
    $named["a$i"] = 1;
}
$GLOBALS['named'] = $named;

f(450, ...$named);

echo "not reached\n";
?>
