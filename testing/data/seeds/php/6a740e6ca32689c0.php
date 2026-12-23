<?php
date_default_timezone_set('UTC');

$startingPoints = [
	-62167046400 - (((101 * 365) + 25) * 86400),
	-62167046400 - (((100 * 365) + 25) * 86400),
	-62167046400 - ((( 99 * 365) + 25) * 86400),
];

foreach ($startingPoints as $startingPoint)
{
	for ($i = -7; $i < 7; $i++ )
	{
		echo date('Y-m-d o-W-N', $startingPoint + ($i * 86400)), "\n";
	}
	echo "\n\n";
}
?>
