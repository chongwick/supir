<?php

class foo {
    private $var;
    function __get($e) {
        return $this;
    }
}

function &noref() { $foo = 1; return $foo; }

$foo = new foo;
try {
    $foo->i = &noref();
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}
var_dump($foo);

?>
