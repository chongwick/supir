<?php
$dir = basename(getcwd());
chdir("..");
var_dump(
    disk_total_space($dir) !== false,
    disk_free_space($dir) !== false
);
?>
