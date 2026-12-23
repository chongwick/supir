<?php
$min_value = 10;
$max_value = 20;
$correct_order = rand($min_value, $max_value);
$incorrect_order = rand($max_value, $min_value);
var_dump($correct_order >= $min_value);
var_dump($correct_order <= $max_value);
var_dump($incorrect_order >= $min_value);
var_dump($incorrect_order <= $max_value);
?>
