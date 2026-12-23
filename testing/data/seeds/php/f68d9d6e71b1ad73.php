<?php
function or1(int $b) { return $b | ($b | 7); }
function or2(int $b) { return ($b | 7) | $b; }
function and1(int $b) { return $b & ($b & 7); }
function and2(int $b) { return ($b & 7) & $b; }

var_dump(or1(2), or2(2), and1(10), and2(10));
?>
