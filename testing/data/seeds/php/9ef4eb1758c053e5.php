<?php
// Each workspace row is eight times the length of the second string.
var_dump(levenshtein('a', str_repeat('b', 8*1024*1024)));
?>
