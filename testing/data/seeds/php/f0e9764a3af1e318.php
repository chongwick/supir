<?php
echo "range(null, null)\n";
var_dump( range(null, null) );

echo "null with int boundary\n";
var_dump( range(null, 5) );
var_dump( range(5, null) );

echo "null with float boundary\n";
var_dump( range(null, 4.5) );
var_dump( range(4.5, null) );

echo "null with string boundary\n";
var_dump( range(null, 'e') );
var_dump( range('e', null) );

echo "Done\n";
?>
