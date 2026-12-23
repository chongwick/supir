<?php

class Test {
    public int $i = 0;
    public string $s = "";
}

$test = new Test;
$i =& $test->i;
$s =& $test->s;
try {
    extract(['i' => 'foo', 's' => 42]);
} catch (Throwable $e) { echo $e::class, ': ', $e->getMessage(), "\n"; }
var_dump($test->i, $test->s);

?>
