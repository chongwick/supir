<?php
function f() {
    $pending = new RuntimeException("pending");
    $fiber = new Fiber(function () use ($pending) {
        try {
            Fiber::suspend();
        } finally {
            throw new LogicException("thrown", 0, $pending);
        }
    });
    $fiber->start();
    throw $pending;
}

try {
    f();
} catch (Throwable $t) {
    for (; $t !== null; $t = $t->getPrevious()) {
        echo $t->getMessage(), "\n";
    }
}
?>
