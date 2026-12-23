<?php
// The replacement is repeated once per array element.
var_dump(substr_replace(array_fill(0, 16, 'x'), str_repeat('y', 2*1024*1024), 0, 1));
?>
