<?php

$o = (object)["foo\0bar" => "baz"];
$r = new ReflectionProperty($o, "foo\0bar");
$r->setRawValueWithoutLazyInitialization($o, 123);

?>
