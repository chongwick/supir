<?php
// The replacement is repeated once per match.
var_dump(str_replace('a', str_repeat('b', 16), str_repeat('a', 1024*1024)));
?>
