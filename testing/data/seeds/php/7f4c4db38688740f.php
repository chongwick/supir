<?php
set_error_handler(function ($errno, $errstr) {
    throw new Exception($errstr);
});

function test(float $k) {
    var_dump(array_key_exists($k, []));
}

try {
    test(1.5);
} catch (Exception $e) {
    echo $e::class, ": ", $e->getMessage(), "\n";
}
?>
