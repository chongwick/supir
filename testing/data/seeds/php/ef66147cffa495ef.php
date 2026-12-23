<?php
define('PHP_OUTPUT_HANDLER_TYPE_INTERNAL', 0);
define('PHP_OUTPUT_HANDLER_TYPE_USER', 1);

ob_start(
    fn ($s) => $s,
    0,
    PHP_OUTPUT_HANDLER_STDFLAGS |
    PHP_OUTPUT_HANDLER_TYPE_INTERNAL |
    PHP_OUTPUT_HANDLER_STARTED |
    PHP_OUTPUT_HANDLER_DISABLED |
    PHP_OUTPUT_HANDLER_PROCESSED
);

$bitmask = ob_get_status()['flags'];

var_dump($bitmask & PHP_OUTPUT_HANDLER_STDFLAGS);
var_dump($bitmask & PHP_OUTPUT_HANDLER_TYPE_USER);
var_dump($bitmask & PHP_OUTPUT_HANDLER_STARTED);
var_dump($bitmask & PHP_OUTPUT_HANDLER_DISABLED);
var_dump($bitmask & PHP_OUTPUT_HANDLER_PROCESSED);
?>
