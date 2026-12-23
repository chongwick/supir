<?php
function foo($x) { return $x & 0x5555555555555554; }
var_dump(foo(-1));
?>
