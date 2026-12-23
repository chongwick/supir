<?php
$z = new DateTimeZone("America/New_York");
/* Start a year early as timelib overflows on the year after PHP_INT_MAX */
$begin = PHP_INT_MAX - 366 * 86400;
foreach ($z->getTransitions($begin, PHP_INT_MAX) as $t) {
    echo $t['ts'], ' ', $t['time'], ' ', $t['offset'], ' ', $t['abbr'], "\n";
}
?>
