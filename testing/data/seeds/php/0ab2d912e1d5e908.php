<?php
$array = [];
$key = [];
try {
    $array[$key] += [$key];
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}
var_dump($array);
?>
