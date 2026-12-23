<?php
$h = "1";
$h .= "2";
try {
    $h /= 0;
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}
var_dump($h);
?>
