<?php

set_error_handler(function ($number, $message) {
	throw new Exception($message);
});

/* Throwing error handlers do no apply for compile time deprecations */
function readonly() {}

?>
DONE
