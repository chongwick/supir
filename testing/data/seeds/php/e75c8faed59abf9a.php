<?php

$string = '<p>foo <b>bar</b> <a href="#">foobar</a></p>';
var_dump(strip_tags($string));
var_dump(strip_tags($string, ['a']));
var_dump(strip_tags($string, ['p', 'a']));
var_dump(strip_tags($string, []));
var_dump(strip_tags($string, ['p' => true, 'a' => false]));
var_dump(strip_tags($string, ['p' => 'a']));

// Previous tests from strip_tags_variation2.phpt
var_dump(strip_tags($string, [0]));
var_dump(strip_tags($string, [1]));
var_dump(strip_tags($string, [1, 2]));
var_dump(strip_tags($string, ['color' => 'red', 'item' => 'pen']));
echo "Done";
?>
