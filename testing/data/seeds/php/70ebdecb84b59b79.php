<?php

$datetime = date_create('2023-06-04');

$datetime->setTime(1,1,1,1 /* If set to any other number, it works fine */);
var_dump($datetime);

$datetime->modify('-100 ms');
var_dump($datetime);

?>
