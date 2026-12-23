<?php
var_dump(str_getcsv("0\t\t\"2\"\n", "\t", escape: ''));
var_dump(str_getcsv("0\t \t'2'\n", "\t", "'", escape: ''));
var_dump(str_getcsv(",,,,", escape: ''));
var_dump(str_getcsv(" \t  \t\t\t ", "\t", escape: ''));
?>
