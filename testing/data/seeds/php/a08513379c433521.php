<?php
$a = ['hello', 'world', 'SPL', 'is', 'fun', '!'];
$ao = new ArrayObject($a);
$ao->uasort(fn ($l, $r) => $l <=> $r);
var_dump($ao);

?>
