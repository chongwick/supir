<?php

$time = '9999-11-33';	// obviously invalid ;-)
$timeZone = new DateTimeZone('UTC');

try {
    $dateTime = new DateTime($time, $timeZone);
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

var_dump(error_get_last());

?>
