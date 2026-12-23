<?php

$a = (object) 'a';
$b = (object) 'b';
$c = (object) 'c';

$foo = new SplObjectStorage;
$foo->offsetSet($a);
$foo->offsetSet($b);

$bar = new SplObjectStorage;
$bar->offsetSet($b);
$bar->offsetSet($c);

$foo->removeAllExcept($bar);
var_dump($foo->offsetExists($a));
var_dump($foo->offsetExists($b));

?>
