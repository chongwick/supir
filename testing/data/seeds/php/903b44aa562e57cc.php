<?php
set_error_handler(function ($errno, $errstr) {
    throw new Exception($errstr);
});

function test(null $k) {
    $a = [];
    $a[$k] ?? 0;
}

try {
    test(null);
} catch (Exception $e) {
    echo $e::class, ": ", $e->getMessage(), "\n";
}
?>
