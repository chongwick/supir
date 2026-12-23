<?php
/*
 * Pass arrays with different data types as keys to array_change_key_case()
 * to test conversion
 */

echo "*** Testing array_change_key_case() : usage variations ***\n";

// arrays of different data types to be passed to $input argument
$inputs = [
	'int' => [
       0 => 'zero',
       1 => 'one',
       12345 => 'positive',
       -2345 => 'negative',
    ],
    'bool' => [
       true => 'true',
       false => 'false',
    ],
    'string' => [
       'strings' => 'strings',
       '' => 'emptys',
    ],
];

// loop through each sub-array of $inputs to check the behavior of array_change_key_case()
foreach($inputs as $key => $input) {
  echo "\n-- $key data --\n";
  var_dump( array_change_key_case($input, CASE_UPPER) );
};

echo "Done";
?>
