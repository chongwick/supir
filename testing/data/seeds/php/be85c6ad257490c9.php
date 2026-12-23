<?php

$array = [
    "lemoN",
    "Orange",
    "banana",
    "apple",
    "Test",
    "TTTT",
    "ttt",
    "ww",
    "x",
    "X",
    "oraNGe",
    "BANANA",
];

echo "Default flag\n";
$temp_array = $array;
var_dump(sort($temp_array)); // expecting : bool(true)
var_dump($temp_array);

echo "SORT_REGULAR\n";
$temp_array = $array;
var_dump(sort($temp_array, SORT_REGULAR)); // expecting : bool(true)
var_dump($temp_array);

echo "SORT_STRING\n";
$temp_array = $array;
var_dump(sort($temp_array, SORT_STRING)); // expecting : bool(true)
var_dump($temp_array);

?>
