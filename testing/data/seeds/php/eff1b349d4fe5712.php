<?php

$old = getenv();
var_dump(getenv("PHP_BUG_79254", true));

putenv("PHP_BUG_79254=BAR");

$new = getenv();
var_dump(array_diff($new, $old));
var_dump(getenv("PHP_BUG_79254", true));

?>
