<?php
/*
 * Pass different integers to ctype_lower() to test which character codes are considered
 * valid lowercase characters
 */

echo "*** Testing ctype_lower() : usage variations ***\n";

$orig = setlocale(LC_CTYPE, "C");

for ($i = 0; $i < 256; $i++) {
    if (ctype_lower(chr($i))) {
        echo "character code $i is a lower case character\n";
    }
}

setlocale(LC_CTYPE, $orig);
?>
