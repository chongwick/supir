<?php

$a = [getenv('a'), getenv('a'), getenv('a')];
$b = $a;
unset($b); // add to GC buffer

array_splice($a, 1, 1);

var_dump($a);

?>
