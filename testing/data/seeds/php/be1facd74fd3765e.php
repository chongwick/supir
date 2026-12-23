<?php

var_dump(preg_match('/', 'Hello world'));
var_dump(preg_last_error_msg() === 'Internal error');

?>
