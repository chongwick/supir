<?php
var_dump(str_getcsv(
    "aaaaaaaaaaaa\0  ",
    "\0",
    "\0",
    escape: '',
));
?>
