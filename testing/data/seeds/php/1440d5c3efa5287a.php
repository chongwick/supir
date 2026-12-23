<?php
/* Empty variables don't count towards max_input_vars, so 1 MB of separators
 * is valid input. It used to cost 32 MB of name/value tables. */
$atLimit = 'a=1&b=2' . str_repeat('&', 1024 * 1024) . 'c=3';
$overLimit = 'a=1&b=2&c=3&d=4';

var_dump(mb_parse_str($atLimit, $result));
var_dump($result);

parse_str($atLimit, $result);
var_dump($result);

var_dump(mb_parse_str($overLimit, $result));
var_dump($result);

parse_str($overLimit, $result);
var_dump($result);
?>
