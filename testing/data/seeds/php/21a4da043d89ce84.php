<?php

$string = 'Hello';

try {
    var_dump( mb_convert_variables('UTF-8', '', $string));
} catch (\ValueError $e) {
    echo $e::class, ': ', $e->getMessage(), PHP_EOL;
}
try {
    var_dump( mb_convert_variables('UTF-8', [], $string));
} catch (\ValueError $e) {
    echo $e::class, ': ', $e->getMessage(), PHP_EOL;
}

?>
