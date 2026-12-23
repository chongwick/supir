<?php

$obj = new class {};

$r = new ReflectionClass($obj);
echo $r;
var_dump( $r->getName() );

?>
