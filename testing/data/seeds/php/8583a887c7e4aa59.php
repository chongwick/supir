<?php

$find_replace = [];
$_a = 333000001;
$_b = 5000001;

for ($j=0; $j<10; $j++) {
    $find_replace[$_a + $j] = $_b + $j;
}

echo strtr('Hello', $find_replace), "\n";

?>
