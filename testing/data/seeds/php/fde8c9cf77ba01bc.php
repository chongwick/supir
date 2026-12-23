<?php

$string = 'Hello';

try {
    var_dump( mb_detect_encoding($string, ''));
} catch (\ValueError $e) {
    echo $e::class, ': ', $e->getMessage(), PHP_EOL;
}
try {
    var_dump( mb_detect_encoding($string, []));
} catch (\ValueError $e) {
    echo $e::class, ': ', $e->getMessage(), PHP_EOL;
}

?>
