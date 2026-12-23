<?php

$a1 = [];
$a2 = [&$a1];
$a1[] =& $a2;

var_dump($a2);

?>
