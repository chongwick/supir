<?php

$datetime = new DateTime;
var_dump(date_modify($datetime, ''));
try {
	var_dump($datetime->modify(''));
} catch (DateMalformedStringException $e) {
	echo $e::class, ': ', $e->getMessage(), "\n";
}

?>
