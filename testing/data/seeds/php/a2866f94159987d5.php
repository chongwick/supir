<?php
// Each piece costs a zval plus a zend_string, so the result is many times
// the size of the input.
$s = str_repeat('ab ', 350*1024);
var_dump(str_word_count($s, 1));
?>
