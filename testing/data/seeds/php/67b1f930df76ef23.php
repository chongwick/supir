<?php
$tz = timezone_open( "UTC" );
$values = [ "31 2020", "60 2020", "91 2020", "121 2020", "130 2020" ];

foreach ( $values as $value )
{
	echo "Testing for {$value}: ";
	$dt = DateTime::createFromFormat( 'z Y', $value );
	if (!$dt) {
		echo DateTime::getLastErrors()['errors'][0], "\n";
	} else {
		echo $dt->format('Y-m-d'), "\n";
	}
}
?>
