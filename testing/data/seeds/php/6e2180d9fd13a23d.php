<?php
/*
 * Pass different integers to ctype_graph() to test which character codes are considered
 * valid visibly printable characters
 */

echo "*** Testing ctype_graph() : usage variations ***\n";

$orig = setlocale(LC_CTYPE, "C");

for ($i = 0; $i < 256; $i++) {
    if (ctype_graph(chr($i))) {
        echo "character code $i is a printable character\n";
    }
}

setlocale(LC_CTYPE, $orig);
?>
