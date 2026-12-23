<?php
var_dump(date_create(str_repeat("\x01", 4 * 1024 * 1024)));
?>
