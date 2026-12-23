<?php
echo "Only digits\n";
var_dump( range("1", "9") );
var_dump( range("9", "1") );

echo "Only digits and char\n";
var_dump( range("9", "A") );
var_dump( range("A", "9") );
echo "Done\n";
?>
