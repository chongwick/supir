<?php
// The replacement is repeated once per match.
var_dump(str_ireplace('A', str_repeat('b', 16), str_repeat('a', 1024*1024)));
?>
