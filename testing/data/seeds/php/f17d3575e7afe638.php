<?php
$i = new ArrayIterator([1,1,1,1,1]);
$i = new CachingIterator($i, CachingIterator::FULL_CACHE);
$i->doesnotexist("x");
?>
