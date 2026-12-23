<?php
class MyDateTime extends DateTime
{
	function __construct()
	{
	}
}

$i = new MyDateTime();

try {
	$m = DateTimeImmutable::createFromMutable( $i );
} catch (\DateObjectError $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}
?>
