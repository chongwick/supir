<?php
ob_start(null, 0);
ob_start(null, 1);
ob_start(null, 2);
ob_start(null, 8191);
ob_start(null, 8192);
ob_start(null, 8193);
var_dump(array_map(fn ($s) => $s["buffer_size"], ob_get_status(true)));
?>
