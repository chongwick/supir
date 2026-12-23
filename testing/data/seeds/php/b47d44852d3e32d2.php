<?php
var_export(str_getcsv("y",",","y","\000"));
echo "\n";
var_export(str_getcsv("\0yy","y","y","\0"));
?>
