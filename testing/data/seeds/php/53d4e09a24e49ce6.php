<?php
$a = ['hello', 'world', 'SPL', 'is', 'fun', '!'];
$ao = new ArrayObject($a);
$ao->uksort(fn ($l, $r) => $l <=> $r);
var_dump($ao);

?>
