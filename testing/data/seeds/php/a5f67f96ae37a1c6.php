<?php

$a = 'a';
$array = [
    'value' => $a . 'b',
];

// Create rc=1 reference.
array_walk($array, function () {});

$m = array_merge_recursive(['value' => 'a'], $array);

var_dump($a, $array, $m);

?>
