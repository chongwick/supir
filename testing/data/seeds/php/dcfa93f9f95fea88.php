<?php

$i1 = new DateInterval('P1D');
$i2 = new DateInterval('PT1H');
var_dump($i1 == $i2);
var_dump($i1 < $i2);
var_dump($i1 > $i2);

$i2 = new DateInterval('P1D');
var_dump($i1 == $i2);
var_dump($i1 < $i2);
var_dump($i1 > $i2);

?>
