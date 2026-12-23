<?php

$o = new class() {
    public function test(): self {}
};

echo (new ReflectionClass($o))->getMethod('test')->getReturnType()->getName(), "\n";

?>
