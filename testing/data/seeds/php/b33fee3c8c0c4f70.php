<?php

$array = [
    "lemoN" => "lemoN",
    "Orange" => "Orange",
    "banana" => "banana",
    "apple" => "apple",
    "Test" => "Test",
    "TTTT" => "TTTT",
    "ttt" => "ttt",
    "ww" => "ww",
    "x" => "x",
    "X" => "X",
    "oraNGe" => "oraNGe",
    "BANANA" => "BANANA",
];

echo "Default flag\n";
$temp_array = $array;
var_dump(arsort($temp_array)); // expecting : bool(true)
var_dump($temp_array);

echo "SORT_REGULAR\n";
$temp_array = $array;
var_dump(arsort($temp_array, SORT_REGULAR)); // expecting : bool(true)
var_dump($temp_array);

echo "SORT_STRING\n";
$temp_array = $array;
var_dump(arsort($temp_array, SORT_STRING)); // expecting : bool(true)
var_dump($temp_array);

?>
