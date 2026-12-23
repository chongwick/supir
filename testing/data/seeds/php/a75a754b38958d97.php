<?php

$a = new SplFixedArray();
for ($i = 0; $i < 128*1024; $i++) {
    @$a->{$i} = 0;
}

$pad = str_repeat('a', max(16*1024*1024 - memory_get_usage(true) - 512*1024, 1));

$a->__wakeup();

?>
