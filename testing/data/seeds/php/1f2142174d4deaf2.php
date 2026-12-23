<?php
/*
 * Pass different integers to ctype_cntrl() to test which character codes are considered
 * valid control characters
 */

echo "*** Testing ctype_cntrl() : usage variations ***\n";

$orig = setlocale(LC_CTYPE, "C");

for ($i = 0; $i < 256; $i++) {
    if (ctype_cntrl(chr($i))) {
        echo "character code $i is control character\n";
    }
}

setlocale(LC_CTYPE, $orig);
?>
