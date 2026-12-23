<?php

$tz = array("UTC", "Europe/London", "Europe/Berlin", "America/Chicago");

foreach ($tz as $zone) {
    echo $zone, "\n";
    date_default_timezone_set($zone);

    $date = date_create("2020-03-10 22:30:41");

    var_dump( date_format($date, "O") );
    var_dump( date_format($date, "P") );
    var_dump( date_format($date, "p") );
}

echo "Z\n";
$date = date_create("2020-03-10 22:30:41Z");

var_dump( date_format($date, "p") );

?>
