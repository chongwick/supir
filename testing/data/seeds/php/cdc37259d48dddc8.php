<?php

class Test {
    public static int $x = 42;
    public static int $y;
    public static $z;
}

$rp = new ReflectionProperty('Test', 'x');
var_dump($rp->getValue());

$rp = new ReflectionProperty('Test', 'y');
try {
    var_dump($rp->getValue());
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

$rp->setValue(null, "24");
var_dump($rp->getValue());

try {
    $rp->setValue(null, "foo");
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}
var_dump($rp->getValue());

Test::$z =& Test::$y;

$rp = new ReflectionProperty('Test', 'z');
try {
    $rp->setValue(null, "foo");
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}
var_dump($rp->getValue());


?>
