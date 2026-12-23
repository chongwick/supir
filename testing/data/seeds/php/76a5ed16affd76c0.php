<?php

$s = new SplObjectStorage();
$s->offsetSet($s);
gc_collect_cycles();
echo "ok";
?>
