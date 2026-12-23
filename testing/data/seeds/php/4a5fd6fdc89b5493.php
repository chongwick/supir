<?php

#[AllowDynamicProperties]
class A {}

$a = new A;

$a->a = 'a';
$r = new ReflectionProperty($a, 'a');

var_dump($r->isReadable(null, $a));
unset($a->a);
var_dump($r->isReadable(null, $a));

$a = new A;
var_dump($r->isReadable(null, $a));

var_dump($r->isReadable(null, null));

?>
