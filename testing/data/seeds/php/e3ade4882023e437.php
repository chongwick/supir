<?php
/*
 * Unset first element of an array and test behaviour of reset()
 */

echo "*** Testing reset() : usage variations ***\n";

$array = array('a', 'b', 'c');

echo "\n-- Initial Position: --\n";
echo current($array) . " => " . key($array) . "\n";

echo "\n-- Unset First element in array and check reset() --\n";
unset($array[0]);
var_dump(reset($array));
?>
