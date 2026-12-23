<?php
// Each piece costs a zval plus a zend_string, so the result is many times
// the size of the input.
$s = str_repeat('a,', 512*1024);
var_dump(explode(',', $s));
?>
