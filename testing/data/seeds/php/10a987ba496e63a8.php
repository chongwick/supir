<?php
$str = "John";
var_dump($GLOBALS["str"]);

/* Extracting Global Variables */
$splat = array("foo" => "bar");
var_dump(extract(array("GLOBALS" => $splat, EXTR_OVERWRITE)));

unset ($splat);

var_dump($GLOBALS["str"]);

echo "\nDone";
?>
