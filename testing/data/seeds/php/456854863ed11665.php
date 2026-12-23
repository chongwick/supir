<?php
function dumpType(ReflectionType $rt) {
    var_dump($rt::class);
    dumpType(null);
}
function test1(): int { }
dumpType((new ReflectionFunction('test1'))->getReturnType());
?>
