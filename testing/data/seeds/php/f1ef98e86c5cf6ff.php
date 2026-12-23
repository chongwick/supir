<?php

function check_var_dump( $variables ) {
    $counter = 1;
    foreach ($variables as $variable) {
        echo "-- Iteration $counter --\n";
        var_dump($variable);
        $counter++;
    }
}

$strings = [
  '',
  ' ',
  "0",
  '\0',
  "\t",
  '\t',
  'PHP',
  "1234\t\n5678\n\t9100\"abcda"  // strings with escape characters
];

check_var_dump($strings);

?>
