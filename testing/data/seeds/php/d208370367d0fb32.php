<?php
var_dump(parse_ini_string('a="b'));
var_dump(parse_ini_string('a=${b'));
var_dump(parse_ini_string('a=${b:-a'));
?>
