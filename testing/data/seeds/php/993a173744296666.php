<?php
/*
 * Pass different integers to ctype_space() to test which character codes are considered
 * valid whitespace characters
 */

echo "*** Testing ctype_space() : usage variations ***\n";

$orig = setlocale(LC_CTYPE, "C");

for ($c = 1; $c < 256; $c++) {
    if (ctype_space(chr($c))) {
        echo "character code $c is a space character\n";
    }
}
setlocale(LC_CTYPE, $orig);
?>
