<?php

echo "*** Testing chr() function: with unexpected inputs for 'ascii' argument ***\n";

// array with different values for $input
$inputs = [
	0,
	1,
	255,
	// float values
	10.5,
	// bool values
	true,
	false,
];

// loop through with each element of the $inputs array to test chr() function
$count = 1;
foreach($inputs as $input) {
  echo "-- Iteration $count --\n";
  var_dump( bin2hex(chr($input)) );
  $count ++;
}

?>
