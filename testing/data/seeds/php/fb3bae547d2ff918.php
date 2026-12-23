<?php
ini_set('date.timezone', 'dummy');
try {
	$dt = new DateTime('now');
} catch (Exception $e) {
	echo $e::class, ': ', $e->getMessage(), "\n";
}
?>
