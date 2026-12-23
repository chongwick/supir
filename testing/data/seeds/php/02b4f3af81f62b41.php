<?php

function test(...$args) {}

$args = array_fill(0, 20000, 1);
$str = str_repeat('abcdefgh,', 300);

test(...$args, ...[explode(',', $str)]);

?>
===DONE===
