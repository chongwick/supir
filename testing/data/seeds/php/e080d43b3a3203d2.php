<?php

var_dump(preg_last_error_msg() === 'No error');
preg_split('/(\d*)/', 'ab2c3u');
var_dump(preg_last_error_msg() === 'Recursion limit exhausted');

?>
