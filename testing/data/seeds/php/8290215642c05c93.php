<?php
$start = new DateTime('2018-12-31 00:00:00');
$interval = new DateInterval('P1M');

try {
	new DatePeriod($start, $interval, 2147483640);
} catch (Exception $e) {
	echo $e::class, ': ', $e->getMessage(), PHP_EOL;
}

try {
	new DatePeriod($start, $interval, 2147483639, DatePeriod::EXCLUDE_START_DATE | DatePeriod::INCLUDE_END_DATE);
} catch (Exception $e) {
	echo $e::class, ': ', $e->getMessage(), PHP_EOL;
}
?>
