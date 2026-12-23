<?php

$datetime = new DateTimeImmutable;
try {
	var_dump($datetime->modify(''));
} catch (DateMalformedStringException $e) {
	echo $e::class, ': ', $e->getMessage(), "\n";
}

?>
