<?php
function cast_string(float $a) { $r = (string) $a; }
function cast_array(float $a) { $r = (array) $a; }
function concat(float $a) { $r = $a . 'x'; }
function bool_xor(float $a) { $r = ($a xor true); }
function power(int $a, int $b) { $r = $a ** $b; }

cast_string(NAN);
cast_array(NAN);
concat(NAN);
bool_xor(NAN);
power(0, -1);
?>
