<?php
$start = new DateTime('2018-12-31 00:00:00 UTC');
$end   = new DateTime('2019-12-31 00:00:00 UTC');

$interval = new DateInterval('P1M');
$period = new DatePeriod($start, $interval, 1);

$iter = $period->getIterator();
var_dump($iter->current());
var_dump($iter->current());
$iter->current()->setTimestamp(0);
var_dump($iter->current());

?>
