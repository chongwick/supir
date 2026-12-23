<?php
$array = new ArrayIterator(array('a', array('b', 'c')));
$regex = [new RegexIterator($array, '/Array/')];
echo "Done\n";
?>
