<?php
var_dump(date_modify(new DateTime(), str_repeat("\x01", 4 * 1024 * 1024)));
?>
