<?php
/*
 * Test how array_diff_assoc() compares binary data
 */

echo "*** Testing array_diff_assoc() : usage variations ***\n";

$array1 = array( b"1",
                 b"hello",
                 "world",
                 "str1" => "hello",
                 "str2" => "world");

$array2 = array( b"1" => 'hello',
                 b"world",
                 "hello",
                 'test');

var_dump(array_diff_assoc($array1, $array2));
var_dump(array_diff_assoc($array2, $array1));

echo "Done";
?>
