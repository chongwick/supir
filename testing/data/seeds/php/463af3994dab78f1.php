<?php
abstract class Broadcaster {
    protected function normalizeChannelHandlerToCallable($callback)
        {
            return is_callable($callback) ? $callback : function (...$args) use ($callback) {
                return Container::getInstance()
                    ->make($callback)
                ->join(...$args);
        };
    }
}
?>
OK
