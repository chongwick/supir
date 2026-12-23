<?php
var_dump(strip_tags("<?\n\"\n"));
var_dump(strip_tags("<\0\n!\n"));
var_dump(strip_tags("<\0\n?\n"));
?>
