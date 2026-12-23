<?php
/*
 * Pass different integers to ctype_xdigit() to test which character codes are considered
 * valid hexadecimal 'digits'
 */

echo "*** Testing ctype_xdigit() : usage variations ***\n";

$orig = setlocale(LC_CTYPE, "C");

for($c = 1; $c < 256; $c++) {
    if (ctype_xdigit(chr($c))) {
        echo "character code $c is a hexadecimal 'digit'\n";
    }
}

setlocale(LC_CTYPE, $orig);
?>
