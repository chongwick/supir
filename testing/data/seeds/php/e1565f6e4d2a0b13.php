<?php

echo "-- Chars as Low and High --\n";
echo "-- An array of elements from low to high --\n";
var_dump( range("a", "z") );
echo "\n-- An array of elements from high to low --\n";
var_dump( range("z", "a") );

echo "\n-- Low and High are equal --\n";
var_dump( range("q", "q") );

echo "\n-- Testing basic string with step --\n";
var_dump( range("a", "h", 2) );

echo "Done\n";
?>
