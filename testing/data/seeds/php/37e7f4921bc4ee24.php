<?php

#[\Deprecated]
function test1() {
}

#[\Deprecated()]
function test2() {
}

#[\Deprecated("use test() instead")]
function test3() {
}

#[\Deprecated(since: "2.0")]
function test4() {
}

$reflection = new ReflectionFunction('test1');
var_dump($reflection->getAttributes()[0]->newInstance());

$reflection = new ReflectionFunction('test2');
var_dump($reflection->getAttributes()[0]->newInstance());

$reflection = new ReflectionFunction('test3');
var_dump($reflection->getAttributes()[0]->newInstance());

$reflection = new ReflectionFunction('test4');
var_dump($reflection->getAttributes()[0]->newInstance());

?>
