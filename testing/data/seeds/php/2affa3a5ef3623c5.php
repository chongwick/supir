<?php

$a = new SplFixedArray(64*1024);

$pad = str_repeat('a', max(10*1024*1024 - memory_get_usage(true) - 1*1024*1024, 1));

clone $a;

?>
