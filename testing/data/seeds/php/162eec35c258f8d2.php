<?php

class foobar {}
$str = "foo";
$str .= "bar";
var_dump(class_uses($str, false));
var_dump(class_uses($str, false));
var_dump($str);

?>
