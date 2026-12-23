<?php
echo "*** Testing str_repeat() with possible strings ***";
$variations = array(
  'a',
  'foo',
  'barbazbax',
  "\x00",
  '\0',
  TRUE,
  4,
  1.23,
  "",
  " "
);

/* variations in string and multiplier as an int */
foreach($variations as $input) {
  echo "\n--- str_repeat() of '$input' ---\n" ;
  for($n=0; $n<4; $n++) {
    echo "-- after repeating $n times is => ";
    echo str_repeat($input, $n)."\n";
  }
}

echo "\n\n*** Testing error conditions ***\n";
try {
    str_repeat($input[0], -1); // Invalid arg for multiplier
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

?>
