<?php
class MyDateTime extends DateTime
{
	function __construct()
	{
	}
}

class MyDateTimeImmutable extends DateTimeImmutable
{
	function __construct()
	{
	}
}

$i = new MyDateTime();
try {
	$m = DateTimeImmutable::createFromInterface( $i );
} catch (\DateObjectError $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

$i = new MyDateTimeImmutable();
try {
	$m = DateTimeImmutable::createFromInterface( $i );
} catch (\DateObjectError $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}
?>
