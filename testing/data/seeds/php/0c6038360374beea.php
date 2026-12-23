<?php

var_dump(json_decode('{132'));
var_dump(json_last_error_msg());
var_dump(json_encode("\xFE\xD0"));
var_dump(json_last_error_msg());

?>
