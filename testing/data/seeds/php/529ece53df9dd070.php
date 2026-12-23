<?php
$array = [1,2,3];
$values = [];

var_dump( array_unshift($array) );
var_dump( array_unshift($array, ...$values) );
var_dump( $array );

echo "Done";
?>
