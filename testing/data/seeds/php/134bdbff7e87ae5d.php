<?php

set_error_handler(function($_, $m) {
    throw new Exception($m);
});

try {
    $foo?->foo;
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

?>
