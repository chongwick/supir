<?php
date_default_timezone_set("Europe/London");

$s = new DateTimeImmutable("1978-12-22 09:15:00 Europe/Amsterdam");
$i = DateInterval::createFromDateString('first monday of next month');
$p = new DatePeriod($s, $i, 7, DatePeriod::EXCLUDE_START_DATE);
echo "Original object:\n";
var_dump($p);

echo "\n\nIterate of object:\n";
foreach ( $p as $d )
{
	echo $d->format(DateTime::ISO8601), "\n";
}

echo "\n\nSerialised object:\n";
$s = serialize($p);
var_dump($s);

echo "\n\nUnserialised object:\n";
$e = unserialize($s);
var_dump($e);

echo "\n\nCalling __serialize manually:\n";
var_dump($p->__serialize());

echo "\n\nIterate of unserialised object:\n";
foreach ( $p as $d )
{
	echo $d->format(DateTime::ISO8601), "\n";
}
?>
