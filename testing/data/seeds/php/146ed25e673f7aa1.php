<?php
/* The limit above is UINT_MAX + 1. It is passed on as an unsigned long, so it
 * has to be honoured rather than dropped for being out of the range of an
 * unsigned int. This match needs more retries than the default allows for. */
$regex = 'A(B|C+)+D|AC+X';
$str = 'A' . str_repeat('C', 24) . 'X';
var_dump(mb_ereg($regex, $str));
var_dump(mb_ereg_match($regex, $str));
?>
