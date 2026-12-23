<?php

$fiber = new Fiber(fn() => throw new Exception('test'));

try {
    $fiber->start();
} catch (Throwable $exception) {
    echo $exception::class, ': ', $exception->getMessage(), "\n";
}

$fiber->getReturn();

?>
