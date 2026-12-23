<?php
var_dump(strtotime(str_repeat("\x01", 4 * 1024 * 1024)));
?>
