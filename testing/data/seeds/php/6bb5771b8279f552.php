<?php
//Set the default time zone
date_default_timezone_set("Europe/London");

echo "*** Testing new DateTimeZone() : basic functionality ***\n";

var_dump( new DateTimeZone("GMT") );
var_dump( new DateTimeZone("Europe/London") );
var_dump( new DateTimeZone("America/Los_Angeles") );

?>
