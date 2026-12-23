<?php

try {
    var_dump(func_get_arg(1));
} catch (\Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

function bar() {
    var_dump(func_get_arg(1));
}

function foo() {
    bar(func_get_arg(1));
}

try {
    foo(1,2);
} catch (\Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

?>
