<?php

echo "int compatible float as step\n";
var_dump( range("a", "h", 2.0) );

// What range does is increment the ASCII character code point
echo "A to z range()\n";
var_dump( range("A", "z") );

echo "Done\n";
?>
