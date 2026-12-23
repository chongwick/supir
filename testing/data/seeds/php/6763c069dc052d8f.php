<?php
$values = range(1, 6000000);
/* array_intersect() now uses a linear-time hash implementation. Use a large
 * internal string sort to retain the hard-timeout workload. */
sort($values, SORT_STRING);
?>
