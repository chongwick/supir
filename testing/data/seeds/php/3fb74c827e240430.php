<?php
namespace Foo;

ini_set("zend.assertions", 0);
var_dump(\assert(false));
var_dump(\assert(true));
var_dump(assert(false));
var_dump(assert(true));
ini_set("zend.assertions", 1);
try {
    var_dump(\assert(false));
} catch (\Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}
var_dump(\assert(true));
try {
    var_dump(assert(false));
} catch (\Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}
var_dump(assert(true));
?>
