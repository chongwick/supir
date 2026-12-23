<?php
set_error_handler(function ($errno, $errstr) {
    throw new Exception($errstr);
});

function test(null $k) {
    $a = [];
    var_dump(isset($a[$k]));
}

try {
    test(null);
} catch (Exception $e) {
    echo $e::class, ": ", $e->getMessage(), "\n";
}
?>
