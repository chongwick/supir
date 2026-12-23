<?php
var_dump( implode(" ", ["hello long", 999999999999999999, PHP_INT_MAX]));
var_dump( implode(" ", ["hello negative long", -999999999999999999, PHP_INT_MIN] ) );
var_dump( implode(" ", ["hello small long", -101, -100, -99, -90, -11, -10, -9, -1, 0, 1, 2, 9, 10, 11, 90, 99, 100, 101] ) );
echo "Done\n";
?>
