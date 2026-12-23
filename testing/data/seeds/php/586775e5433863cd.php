<?php

$s = "123";
$s1 = "test";
$s2 = "45345some";

$s <<= 2;
var_dump($s);

try {
    $s1 <<= 1;
    var_dump($s1);
} catch (\Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

$s2 <<= 3;
var_dump($s2);

echo "Done\n";
?>
