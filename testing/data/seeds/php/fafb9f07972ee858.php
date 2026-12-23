<?php

$str = "foo";
$str .= "bar";
spl_autoload($str);
spl_autoload($str);
var_dump($str);

?>
