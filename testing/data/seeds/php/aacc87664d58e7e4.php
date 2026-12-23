<?php

$fiber = new Fiber(function () {
    try {
        Fiber::suspend('test');
    } catch (Throwable $exception) {
        echo $exception::class, ': ', $exception->getMessage(), "\n";
    }
});

$value = $fiber->start();
var_dump($value);

$fiber->throw(new Exception('test'));

?>
