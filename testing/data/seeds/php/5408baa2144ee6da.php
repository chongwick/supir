<?php
$tzids = [ 'Europe/London', 'America/New_York', 'Europe/Berlin' ];

foreach ($tzids as $tzid)
{
	$tz = new DateTimeZone($tzid);
	$t  = $tz->getTransitions();
	var_dump(sizeof($t), end($t));
}
?>
