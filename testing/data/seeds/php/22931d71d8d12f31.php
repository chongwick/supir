<?php

function test(Type &$ref) {
}
try {
    call_user_func('test', 0);
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

?>
