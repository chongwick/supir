<?php

function foo(X&Y $foo = null) {
    var_dump($foo);
}

try {
    foo(5);
} catch (\Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

?>
