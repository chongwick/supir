<?php

function demo(string $arg) {}

$p = new ReflectionParameter("\\demo", 0);
var_dump($p->getName());

$p = new ReflectionParameter("demo", 0);
var_dump($p->getName());

?>
