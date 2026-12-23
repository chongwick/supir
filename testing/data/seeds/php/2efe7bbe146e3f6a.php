<?php

function &nonNumericStringRef() {
    static $a = "x";
    return $a;
}

class Foo {
    public static int $i;
}

try {
    Foo::$i = &nonNumericStringRef();
} catch (Throwable $e) { echo $e::class, ': ', $e->getMessage(), "\n"; }
try {
    var_dump(Foo::$i);
} catch (Throwable $e) { echo $e::class, ': ', $e->getMessage(), "\n"; }
var_dump(nonNumericStringRef());

?>
