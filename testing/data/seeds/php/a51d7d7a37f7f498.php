<?php

$rc = new ReflectionClass("Directory");
var_dump($rc->isInstantiable());
try {
    $d = $rc->newInstanceWithoutConstructor();
} catch (\Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), PHP_EOL;
}

var_dump($d);
try {
    var_dump($d->read());
} catch (\Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), PHP_EOL;
}

?>
