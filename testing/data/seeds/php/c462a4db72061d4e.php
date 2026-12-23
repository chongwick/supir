<?php
echo "Increasing Range\n";
var_dump( range(1.5, 6.5) );

echo "\nDecreasing range\n";
var_dump( range(6.5, 1.5) );

echo "\nBoundaries are equal\n";
var_dump( range(5.5, 5.5) );

echo "\nPassing int step\n";
var_dump( range(1.5, 10.5, 3) );
var_dump( range(10.5, 1.5, 3) );
var_dump( range(1.5, 10.5, "3") );

echo "\nPassing float step\n";
var_dump( range(1.6, 2.2, 0.1) );
var_dump( range(2.2, 1.6, 0.1) );
var_dump( range(1.6, 2.2, "0.1") );

echo "Done\n";
?>
