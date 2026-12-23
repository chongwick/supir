<?php

// other types in an array
$not_float_types = [
	"-2147483648" => -2147483648, // max negative integer value
	"2147483647" => 2147483648,  // max positive integer value
	"stream resource" => STDERR,
	"\"0.0\"" => "0.0", // string
	"\"1.0\"" => "1.0",
	"\"-1.3e3\"" => "-1.3e3",
	"\"bob-1.3e3\"" => "bob-1.3e3",
	"\"10 Some dollars\"" => "10 Some dollars",
	"\"10.2 Some Dollars\"" => "10.2 Some Dollars",
	"\"10.0 dollar\" + 1" => "10.0 dollar" + 1,
	"\"10.0 dollar\" + 1.0" => "10.0 dollar" + 1.0,
	"\"\"" => "",
	"true" => true,
	"false" => false,
	"null" => null,
];
/* loop through the $not_float_types to see working of
   floatval() on non float types, expected output: float value valid floating point numbers */
echo "\n*** Testing floatval() on non floating types ***\n";
foreach ($not_float_types as $key => $type ) {
   echo "\n-- Iteration : $key --\n";
   var_dump( floatval($type) );
}

?>
