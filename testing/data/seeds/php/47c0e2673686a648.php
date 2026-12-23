<?php
// Every newline expands to six bytes.
var_dump(nl2br(str_repeat("\n", 2 * 1024 * 1024)));
?>
