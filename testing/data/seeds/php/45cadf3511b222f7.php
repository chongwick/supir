<?php
/*
 * Test basic functionality of array_merge()
 */

echo "*** Testing array_merge() : basic functionality ***\n";

//indexed array
$array1 = array ('zero', 'one', 'two');
//associative array
$array2 = array ('a' => 1, 'b' => 2, 'c' => 3);

var_dump(array_merge($array1, $array2));

var_dump(array_merge($array2, $array1));

echo "Done";
?>
