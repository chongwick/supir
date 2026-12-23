<?php

function check_var_dump( $variables ) {
    $counter = 1;
    foreach( $variables as $variable ) {
        echo "-- Iteration $counter --\n";
        var_dump($variable);
        $counter++;
    }
}

$integers = [
  +2147483648, // max 32bit positive integer + 1
  -2147483648, // min 32bit positive integer - 1
];

check_var_dump($integers);

?>
