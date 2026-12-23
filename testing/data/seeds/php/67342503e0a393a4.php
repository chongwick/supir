<?php
/*
* Passing anonymous(run-time) callback function with following variations:
*   with one parameter
*   two parameters
*   three parameters
*   extra parameters
*   without parameters
*/

echo "*** Testing array_walk() : anonymous function as callback ***\n";

$input = array(2, 5, 10, 0);

echo "-- Anonymous function with one argument --\n";
var_dump( array_walk($input, function($value) { var_dump($value); echo "\n"; }));

echo "-- Anonymous function with two arguments --\n";
var_dump( array_walk($input, function($value, $key) { var_dump($key); var_dump($value); echo "\n"; }));

echo "-- Anonymous function with three arguments --\n";
var_dump( array_walk($input, function($value, $key, $user_data) { var_dump($key); var_dump($value); var_dump($user_data); echo "\n"; }, 10));

echo "-- Anonymous function with null argument --\n";
var_dump( array_walk( $input, function() { echo "1\n"; }));
echo "Done"
?>
