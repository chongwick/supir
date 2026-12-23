<?php
/* A negative limit must leave the default of Oniguruma in place, rather than
 * being converted to an unsigned int of UINT_MAX. This match needs more
 * retries than the default allows for. */
$regex = 'A(B|C+)+D|AC+X';
$str = 'A' . str_repeat('C', 24) . 'X';
var_dump(mb_ereg($regex, $str));
?>
