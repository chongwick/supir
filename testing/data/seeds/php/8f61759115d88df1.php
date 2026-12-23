<?php

$x = [1,2,3];
unset($x[1]);

$inputs = [
  [],
  [1,2,3],
  [0=>1, 1=>2, 2=>3],
  [1=>1, 2=>2, 3=>3],
  [0=>1, 2=>3],
  $x,
];

foreach ($inputs as $input) {
  print_r(array_keys($input));
  print_r(array_values($input));
}
?>
