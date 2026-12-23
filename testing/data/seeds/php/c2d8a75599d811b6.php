<?php

var_dump(substr_compare('', '', 0, 0));
var_dump(substr_compare('', '', 0));

var_dump(substr_compare('abc', '', 3, 0));
var_dump(substr_compare('abc', '', 3));

var_dump(substr_compare('abc', "\0", 3));

?>
