<?php
$firstyear = 2035;
$lastyear = 2040;
$tz = 'America/Los_Angeles';
date_default_timezone_set('America/Los_Angeles');

$dt = new DateTime((string) ($firstyear - 1) . "-07-02");
$di = new DateInterval('P6M');

for ($i = 0; $i < ($lastyear - $firstyear) * 2; $i++) {
	$dt->add($di);
	$gmto = $dt->getOffset();
	echo "Time Zone offset for $tz for " , $dt->format('Y-m-d') , " is $gmto\n";
}
?>
