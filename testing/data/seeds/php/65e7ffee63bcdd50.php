<?php

$arr[PHP_INT_MAX] = 1;
try {
    $arr[] = 2;
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

var_dump($arr);
?>
