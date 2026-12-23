<?php
// The replacement is repeated once per match.
var_dump(strtr(str_repeat('a', 1024*1024), ['a' => str_repeat('b', 16)]));
?>
