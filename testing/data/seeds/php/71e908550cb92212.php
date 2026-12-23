<?php
/*
 * Testing array_walk() with an array having subarrays as elements
*/

echo "*** Testing array_walk() : array with subarray ***\n";

function callback($value, $key)
{
   // dump the arguments to check that they are passed
   // with proper type
   var_dump($key);  // key
   var_dump($value); // value
   echo "\n"; // new line to separate the output between each element
}

$input = array(
  array(),
  array(1),
  array(1,2,3),
  array("Mango", "Orange"),
  array(array(1, 2, 3))
);

var_dump( array_walk( $input, "callback"));

echo "Done"
?>
