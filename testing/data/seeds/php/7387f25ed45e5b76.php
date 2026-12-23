<?php

function test($a = 1, $b) {
}
try {
    test(b: 2);
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

?>
