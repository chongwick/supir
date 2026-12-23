<?php

var_dump(hexdec("012345"));
var_dump(hexdec("12345"));

try {
    var_dump(hexdec("q12345"));
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage() . "\n";
}

try {
    var_dump(hexdec("12345+?!"));
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage() . "\n";
}

try {
    var_dump(hexdec("12345q"));
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage() . "\n";
}

try {
    var_dump(hexdec("11111111111111111z"));
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage() . "\n";
}

var_dump(hexdec("12345678901234567"));
var_dump(hexdec("17fffffffffffffff"));

?>
