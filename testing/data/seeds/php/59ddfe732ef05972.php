<?php
function foo($x) { return $x & 0x200000003; }
var_dump(foo(-1));
?>
