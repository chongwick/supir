<?php
echo "*** Testing ucwords() : usage variations ***\n";

var_dump(ucwords('testing-dashed-words', '-'));
var_dump(ucwords('test(braced)words', '()'));
var_dump(ucwords('testing empty delimiters', ''));
var_dump(ucwords('testing ranges', 'a..e'));

echo "Done\n";
?>
