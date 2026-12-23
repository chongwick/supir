<?php
$formats = [
	'next weekday 15:30',
	'+5 hours noon',
	'-8 days March 23',
	'+72 seconds UTC',
];

foreach ($formats as $format) {
	try {
		$d = DateInterval::createFromDateString($format);
	} catch (DateMalformedIntervalStringException $e) {
		echo $e::class, ': ', $e->getMessage(), "\n";
	}
}

echo "====\n";

foreach ($formats as $format) {
	$d = date_interval_create_from_date_string($format);
}

?>
