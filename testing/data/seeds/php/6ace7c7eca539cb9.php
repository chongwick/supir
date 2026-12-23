<?php

$fn1 = function(self $x) {};
try {
    (new ReflectionFunction($fn1))->getParameters()[0]->getClass();
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

$fn2 = function(parent $x) {};
try {
    (new ReflectionFunction($fn2))->getParameters()[0]->getClass();
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

class Test {}
$fn3 = (function(parent $x) {})->bindTo(new Test, Test::class);
try {
    (new ReflectionFunction($fn3))->getParameters()[0]->getClass();
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

?>
