<?php

$val = 4;
$str = "John";

var_dump($val);
var_dump($str);

/* Extracting Global Variables */
var_dump(extract($GLOBALS, EXTR_REFS));
var_dump($val);
var_dump($str);

echo "\nDone";
?>
