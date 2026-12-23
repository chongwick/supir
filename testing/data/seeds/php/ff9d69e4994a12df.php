<?php
$array = [1,2,3];
$values = [];

var_dump( array_push($array) );
var_dump( array_push($array, ...$values) );
var_dump( $array );

echo "Done";
?>
