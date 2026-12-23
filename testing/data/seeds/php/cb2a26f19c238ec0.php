<?php
error_reporting(E_ALL);
$var11 = new StdClass();

try {
    $var16 = error_reporting($var11);
} catch (Throwable $exception) {
    echo $exception::class, ': ', $exception->getMessage(), "\n";
}
?>
