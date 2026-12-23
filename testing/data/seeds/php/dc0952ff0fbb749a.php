<?php
class MyDateTimeZone extends DateTimeZone
{
	function __construct()
	{
	}
}

$mdtz = new MyDateTimeZone();
$fusion = $mdtz;
try {
	date_create("2005-07-14 22:30:41", $fusion);
} catch (Error $e) {
	echo $e::class, ': ', $e->getMessage(), "\n";
}
?>
