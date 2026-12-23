<?php

$values = [
  [],
  [true],
  [[], []],
  [[1, 2], ['a', 'b']],
  [1 => 'One'],
  ["test" => "is_array"],
  [0],
  [-1],
  [10.5, 5.6],
  ['string', 'test'],
];

foreach ($values as $value) {
    print_r($value, false);
    // $ret_string captures the output
    $ret_string = print_r($value, true);
    echo "\n$ret_string\n";
}

?>
