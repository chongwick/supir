<?php

var_dump(mb_convert_encoding("\xff", "ASCII", ["UTF-8", "UTF-16"]));

$str = "\xff";
var_dump(mb_convert_variables("ASCII", ["UTF-8", "UTF-16"], $str));
var_dump(bin2hex($str));

?>
