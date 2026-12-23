<?php
echo "*** Testing file_exists() : usage variations ***\n";

var_dump(file_exists(false));
var_dump(file_exists(''));
var_dump(file_exists(' '));
var_dump(file_exists('|'));
echo "Done";
?>
