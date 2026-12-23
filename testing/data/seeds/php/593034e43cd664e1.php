<?php
$propertySets = [
	'2023-01-16 17:01:19',
	'2023-01-16-foobar$*',
];

foreach( $propertySets as $propertySet )
{
	try {
		$d = DateInterval::__set_state( [ 'date_string' => $propertySet ] );
		echo "OK\n";
	} catch (\Error $e) {
		echo $e::class, ': ', $e->getMessage(), "\n";
	}
}
?>
