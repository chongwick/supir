<?php
class a
{
    function __destruct()
    {
        $gen = (function () {
            $from = (function () {
                $cv = [new a];
                Fiber::suspend();
            })();
            yield from $from;
        })();
        $fiber = new Fiber(function () use ($gen, &$fiber) {
            $gen->current();
        });
        $fiber->start();
    }
}
new a;
?>
