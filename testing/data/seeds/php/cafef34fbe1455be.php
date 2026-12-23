<?php

$s = new SplObjectStorage();
$y = 1;
$o = new stdClass();
$x = [$o, &$y];
$s->__unserialize([$x, []]);
var_dump($s);
$val = $s[$o];
$val = 123;
var_dump($s);
?>
