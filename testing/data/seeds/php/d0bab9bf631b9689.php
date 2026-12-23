<?php
$nums = range(0, 3);
$numIt = new ArrayIterator($nums);

for ($numIt->rewind(); $numIt->valid();) {
    echo "{$numIt->key()} => {$numIt->current()}\n";
    $numIt->offsetUnset($numIt->key());
}
?>
