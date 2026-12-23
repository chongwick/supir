<?php

define('my_Constant', 5, true);

try {
	var_dump(MY_CONSTANT);
} catch (Throwable $e) {
	echo $e::class, ': ', $e->getMessage(), PHP_EOL;
}

define('MY_CONSTANT', 5, false);
var_dump(MY_CONSTANT);

?>
