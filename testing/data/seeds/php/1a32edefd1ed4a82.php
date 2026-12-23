<?php

function f(int $n) {
    if ($n > 0) {
        f($n - 1);
        return;
    }
    throw new Exception();
}

try {
    f(30000);
} catch (Exception $e) {
}

echo "not reached\n";
?>
