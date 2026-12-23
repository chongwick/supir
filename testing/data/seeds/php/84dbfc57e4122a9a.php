<?php
$var5 = mb_ereg_search_init("","2");
var_dump($var5);
$var6 = mb_eregi_replace("2","","");
var_dump($var6);

try {
    $var13 = mb_ereg_search_pos();
} catch (\Error $e) {
    echo $e::class, ': ', $e->getMessage(), PHP_EOL;
}
?>
