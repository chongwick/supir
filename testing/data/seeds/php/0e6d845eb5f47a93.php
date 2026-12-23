<?php

$array = [
    'foo',
    'bar',
    'baz',
];

mt_srand(1, MT_RAND_PHP);
function custom_array_rand() {
    global $array;
    $key = array_rand($array);
    var_dump('found key ' . $key);
    return $array[$key];
}

var_dump(
    custom_array_rand(),
    custom_array_rand(),
    custom_array_rand(),
);
?>
