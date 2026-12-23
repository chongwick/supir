<?php
/*
 * Test array_map() by passing anonymous callback function with following variations
 */

echo "*** Testing array_map() : anonymous callback function ***\n";

$array1 = array(1, 2, 3);
$array2 = array(3, 4, 5);

echo "-- anonymous function with all parameters and body --\n";
var_dump( array_map( function($a, $b) { return array($a, $b); }, $array1, $array2));

echo "-- anonymous function with two parameters and passing one array --\n";
try {
    var_dump( array_map( function($a, $b) { return array($a, $b); }, $array1));
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

echo "-- anonymous function with NULL parameter --\n";
var_dump( array_map( function() { return NULL; }, $array1));

echo "-- anonymous function with NULL body --\n";
var_dump( array_map( function($a) { }, $array1));

echo "-- passing NULL as 'array1' --\n";
try {
    var_dump( array_map( function($a) { return array($a); }, NULL));
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

echo "Done";
?>
