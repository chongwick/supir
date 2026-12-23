<?php

class Test {
    public int $prop = 42;
}

$test = new Test;
try {
    array_walk($test, function(&$ref) {
        $ref = []; // Should throw
    });
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}
var_dump($test);

?>
