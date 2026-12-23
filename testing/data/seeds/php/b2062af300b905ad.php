<?php
echo "Increasing Range\n";
var_dump( range("1", "10") );

echo "\nDecreasing range\n";
var_dump( range("10", "1") );

echo "\nBoundaries are equal\n";
var_dump( range("5", "5") );

echo "\nPassing int step\n";
var_dump( range("1", "10", 3) );
var_dump( range("10", "1", 3) );
var_dump( range("1", "10", "3") );

echo "\nPassing float step\n";
var_dump( range("1", "2", 0.1) );
var_dump( range("2", "1", 0.1) );
var_dump( range("1", "2", "0.1") );

echo "Done\n";
?>
