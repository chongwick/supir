<?php
//Set the default time zone
date_default_timezone_set("Europe/London");

$d = new DateTimeImmutable("2022-04-14 11:27:42");
echo "Original object:\n";
var_dump($d);

echo "\n\nSerialised object:\n";
$s = serialize($d);
var_dump($s);

echo "\n\nUnserialised object:\n";
$e = unserialize($s);
var_dump($e);

echo "\n\nCalling __serialize manually:\n";
var_dump($d->__serialize());

echo "\n\nCalling __unserialize manually:\n";
$d = new DateTimeImmutable;
$d->__unserialize(
	[
		'date' => '2022-04-14 11:27:42.541106',
		'timezone_type' => 3,
		'timezone' => 'UTC',
	]
);
var_dump($d);

echo "\n\nCalling __unserialize a few more times, with abbreviations:\n";
$d->__unserialize(
	[
		'date' => '2022-04-14 11:27:42.541106',
		'timezone_type' => 2,
		'timezone' => 'CEST',
	]
);
var_dump($d);
$d->__unserialize(
	[
		'date' => '2022-04-14 11:27:42.541106',
		'timezone_type' => 1,
		'timezone' => '+0130',
	]
);
var_dump($d);

?>
