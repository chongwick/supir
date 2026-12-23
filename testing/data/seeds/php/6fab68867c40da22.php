<?php
$rf = new ReflectionFunction(function() {});
var_dump($rf->isAnonymous());

$rf = new ReflectionFunction('strlen');
var_dump($rf->isAnonymous());

$rf = new ReflectionFunction(strlen(...));
var_dump($rf->isAnonymous());
?>
