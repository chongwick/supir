<?php
$tz = new DateTimeZone("CEST");
var_dump($tz->__serialize());

$tz = new DateTimeZone("UTC");
$tz->__unserialize(
	[
		'timezone_type' => 3,
		'timezone' => 'Europe/London',
	]
);
var_dump($tz);

$tz->__unserialize(
	[
		'timezone_type' => 2,
		'timezone' => 'CEST',
	]
);
var_dump($tz);

$tz->__unserialize(
	[
		'timezone_type' => 1,
		'timezone' => '+0130',
	]
);
var_dump($tz);

?>
