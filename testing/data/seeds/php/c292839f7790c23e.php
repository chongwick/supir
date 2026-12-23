<?php
// The glue is repeated once per element.
var_dump(implode(str_repeat('-', 1024*1024), array_fill(0, 32, 'x')));
?>
