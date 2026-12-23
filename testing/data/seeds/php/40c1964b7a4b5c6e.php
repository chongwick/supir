<?php

$array[] = 'data1';
unset($array[0]);
$array = array_values($array);
$array[] = 'data2';
$array[] = 'data3';
var_dump($array);

?>
