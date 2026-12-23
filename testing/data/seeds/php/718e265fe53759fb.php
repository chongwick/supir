<?php

class Test {
    public int $x;
}

$test = new Test;
$test->x = 42;
settype($test->x, 'string');
// Same as $test->x = (string) $test->x.
// Leaves value unchanged due to coercion
var_dump($test->x);

try {
    settype($test->x, 'array');
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}
var_dump($test->x);

?>
