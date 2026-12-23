<?php
var_dump(date_interval_create_from_date_string(str_repeat("\x01", 4 * 1024 * 1024)));
?>
