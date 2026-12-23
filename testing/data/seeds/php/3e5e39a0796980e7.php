<?php
echo "*** Testing DateTimeZone::getTransitions() : basic functionality ***\n";

//Set the default time zone
date_default_timezone_set("Europe/London");

// Create a DateTimeZone object
$tz = new DateTimeZone("Europe/London");

$tran = $tz->getTransitions(-306972000, -37241999);

if (!is_array($tran)) {
    echo "TEST FAILED: Expected an array\n";
}

echo "\n-- Total number of transitions: " . count($tran). " --\n";

echo "\n-- Format a sample entry for Spring 1963 --\n";
var_dump( $tran[6] );

?>
