<?php
$date = new DateTime('2016-11-05 23:45:00', new DateTimeZone('America/New_York'));

foreach (range(1, 20) as $i) {
	echo $date->format('Y/m/d H:i e T'), "\n";

	$date->add(new DateInterval('PT15M'));
}
?>
