<?php
set_error_handler(function ($errno, $errstr) {
    throw new Exception($errstr);
});

function test_isset(string $s) {
    $x = isset($s["1x"][0]);
}

function test_empty(string $s) {
    $x = empty($s["1x"][0]);
}

foreach (['test_isset', 'test_empty'] as $f) {
    try {
        $f("abc");
    } catch (Exception $e) {
        echo $e::class, ": ", $e->getMessage(), "\n";
    }
}
?>
