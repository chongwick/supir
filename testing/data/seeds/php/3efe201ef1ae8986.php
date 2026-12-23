<?php

$obj = new class {
    public $p = 42;
};

$reflector = new ReflectionClass($obj);
$name = $reflector->getName();
var_dump(str_contains($name, "\0"));

$p = $reflector->getProperty($name . '::p');
var_dump($p->getName(), $p->getValue($obj));

?>
