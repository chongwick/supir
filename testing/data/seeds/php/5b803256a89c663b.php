<?php
/*
 * Test array_merge() with multi-dimensional arrays
 */

echo "*** Testing array_merge() : usage variations ***\n";

$arr1 = array('zero', 'one', 'two', array(0));
$arr2 = array(1, 2, 3);

echo "\n-- Merge a two-dimensional and a one-dimensional array --\n";
var_dump(array_merge($arr1, $arr2));

echo "\n-- Merge an array and a sub-array --\n";
var_dump(array_merge($arr1[3], $arr2));
var_dump(array_merge($arr2, $arr1[3]));

echo "Done";
?>
