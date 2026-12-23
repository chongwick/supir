<?php
$strings = [
	"x",
	"x UTC",
	"xx UTC",
	"xUTC",
	"UTCx",
	"UTC xx",
];

foreach ($strings as $string)
{
	echo "Parsing '{$string}':\n";

	$tz = timezone_open($string);
	var_dump($tz);

	try {
		$tz = new \DateTimeZone($string);
	} catch (DateInvalidTimeZoneException $e) {
		echo $e::class, ': ', $e->getMessage(), "\n";
	}

	echo "\n\n";
}
?>
