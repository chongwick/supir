<?php

$values = [
  [],
  [null],
  [false],
  [true],
  [''],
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
    var_dump($value);
}

?>
