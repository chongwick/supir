<?php
/*
 * Pass different integers to ctype_punct() to test which character codes are considered
 * valid punctuation characters
 */

echo "*** Testing ctype_punct() : usage variations ***\n";

$orig = setlocale(LC_CTYPE, "C");

for ($c = 1; $c < 256; $c++) {
    if (ctype_punct(chr($c))) {
        echo "character code $c is punctuation\n";
    }
}

setlocale(LC_CTYPE, $orig);
?>
