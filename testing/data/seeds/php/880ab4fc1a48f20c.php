<?php
$f = new Fiber(Fiber::suspend(...));
$f->start();

$reflection = new ReflectionFiber($f);

var_dump($reflection->getExecutingFile());
var_dump($reflection->getExecutingLine());
var_dump($reflection->getTrace());

?>
