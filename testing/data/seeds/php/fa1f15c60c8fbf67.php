<?php
$h = new RecursiveArrayIterator(array());
$x = new ReflectionMethod('RecursiveArrayIterator', 'count');
$z = $x->invoke($h);
?>
DONE
