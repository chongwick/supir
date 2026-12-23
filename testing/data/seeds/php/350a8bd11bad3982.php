<?php

$string = str_repeat("a", 6 * 1024 * 1024);
$marker = str_repeat("b", 5 * 1024 * 1024);

mb_strimwidth($string, 0, 5 * 1024 * 1024 + 512 * 1024, $marker);
echo "not reached\n";
?>
