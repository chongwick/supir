<?php
/*
* Testing the behavior of array_intersect_assoc() by passing array with
* binary values for $arr1 and $arr2 argument.
*/

echo "*** Testing array_intersect_assoc() : binary safe checking ***\n";

// array with binary values
$arr_binary = array(b"hello", b"world");
// simple array
$arr_normal = array("hello", "world");

// array with binary value for $arr1 argument
var_dump( array_intersect_assoc($arr_binary, $arr_normal) );

// array with binary value for $arr2 argument
var_dump( array_intersect_assoc($arr_normal, $arr_binary) );

// array with binary value for both $arr1 and $arr2 argument
var_dump( array_intersect_assoc($arr_binary, $arr_binary) );

echo "Done";
?>
