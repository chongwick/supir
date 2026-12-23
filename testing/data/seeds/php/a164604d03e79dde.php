<?php
// Each field costs a zval plus a zend_string.
var_dump(str_getcsv(str_repeat('a,', 512*1024)));
?>
