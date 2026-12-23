<?php
date_default_timezone_set('UTC');

foreach ( [ '+99:60', '+99:62', '-99:62', '-99:60', '+9960', '-9960', '+9959', '-9959' ] as $test )
{
	echo "Testing {$test}: ";
	try {
		$d = new DateTimeZone($test);
		echo $d->getName(), "\n";
	} catch (Exception $e) {
		echo $e::class, ': ', $e->getMessage(), "\n";
	}
}


?>
