<?php

$i = 5;
$a = [$i];

try {
    var_dump( mb_convert_variables('UTF-8', 'EUC-JP', $i, $a));
} catch (\ValueError $e) {
    echo $e::class, ': ', $e->getMessage(), PHP_EOL;
}
try {
    var_dump( mb_convert_variables('UTF-8', 'EUC-JP', $a));
} catch (\ValueError $e) {
    echo $e::class, ': ', $e->getMessage(), PHP_EOL;
}

?>
