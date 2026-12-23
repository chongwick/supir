<?php
$var0 = "e";
$var2 = "";
$var3 = "";
try {
    $var8 = mb_ereg_replace($var2,$var3,$var3,$var0);
    var_dump($var8);
} catch (\ValueError $e) {
    echo $e::class, ': ', $e->getMessage(), PHP_EOL;
}

?>
