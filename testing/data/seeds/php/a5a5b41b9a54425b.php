<?php

var_dump(quoted_printable_encode(""));
var_dump(quoted_printable_encode("test"));

var_dump(quoted_printable_encode(1));
var_dump(quoted_printable_encode(false));

echo "Done\n";
?>
