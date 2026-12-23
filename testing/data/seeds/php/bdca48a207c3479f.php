<?php
try {
	$i = DateInterval::createFromDateString("foobar");
} catch (DateMalformedIntervalStringException $e) {
	echo $e::class, ': ', $e->getMessage(), "\n";
}
?>
