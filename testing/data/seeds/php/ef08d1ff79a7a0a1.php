<?php
/*
 * Check that results of array_slice are correct when there are holes in buckets caused by unset()
 */

echo "*** Testing array_slice() : usage variations ***\n";

function dump_slice(array $input, $offsetToUnset, int $offset, int $length) {
    unset($input[$offsetToUnset]);
    var_dump(array_slice($input, $offset, $length));
}

echo "\n-- Call array_slice() on array with string keys--\n";
$input = ['one' => 'un', 'two' => 'deux', 23 => 'twenty-three', 'zero'];
dump_slice($input, 'two', 0, 1);
dump_slice($input, 'two', 0, 2);
dump_slice($input, 'two', 0, 3);
dump_slice($input, 23, 1, 2);

echo "\n-- Call array_slice() on array with packed keys--\n";
$input = [10, 11, 12, 'thirteen'];
dump_slice($input, 0, 0, 1);
dump_slice($input, 1, 0, 1);
dump_slice($input, 1, 0, 3);
dump_slice($input, 1, -1, 1);
dump_slice($input, 1, 0, 3);
dump_slice($input, 1, -3, 3);

echo "Done";
?>
