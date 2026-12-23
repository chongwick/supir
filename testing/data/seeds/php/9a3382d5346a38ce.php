<?php

#[AllowDynamicProperties]
class A {}

$obj = new A;
$obj->prop = 0;

$rp = new ReflectionProperty($obj, 'prop');
var_dump($rp->isReadable(null, $obj));

?>
