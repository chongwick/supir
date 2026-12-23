<?php
var_dump(str_getcsv('"', escape: ''));
var_dump(str_getcsv('"field","', escape: ''));
var_dump(str_getcsv('"","a', escape: ''));
?>
