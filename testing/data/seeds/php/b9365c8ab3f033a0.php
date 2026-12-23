<?php

class Foo {
    function __toString() {}
}

function test($y = new Foo() < "") {
    var_dump();
}

try {
    test();
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

?>
