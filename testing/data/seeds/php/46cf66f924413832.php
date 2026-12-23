<?php

$x = [0];
try {
    $x **= 1;
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}
var_dump($x);

$x = [0];
try {
    $x **= $x;
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}
var_dump($x);

?>
