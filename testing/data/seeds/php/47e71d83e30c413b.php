<?php

function check_printr( $variables ) {
    $counter = 1;
    foreach( $variables as $variable ) {
        echo "-- Iteration $counter --\n";
        print_r($variable, false);
        // $return=TRUE, print_r() will return its output, instead of printing it
        $ret_string = print_r($variable, true); //$ret_string captures the output
        echo "\n$ret_string\n";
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

check_printr($strings);

?>
