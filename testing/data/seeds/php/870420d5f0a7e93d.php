<?php

$string = 'Hello';

try {
    var_dump( mb_convert_encoding($string, 'UTF-8', ''));
} catch (\ValueError $e) {
    echo $e::class, ': ', $e->getMessage(), PHP_EOL;
}
try {
    var_dump( mb_convert_encoding($string, 'UTF-8', []));
} catch (\ValueError $e) {
    echo $e::class, ': ', $e->getMessage(), PHP_EOL;
}

?>
