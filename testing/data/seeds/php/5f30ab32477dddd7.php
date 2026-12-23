<?php
foreach([INF, -INF, 10e300, -10e300, NAN, -NAN] as $var) {
	try {
		time_sleep_until($var);
	} catch (Throwable $e) {
		echo $e::class, ': ', $e->getMessage(), "\n";
	}
}
?>
