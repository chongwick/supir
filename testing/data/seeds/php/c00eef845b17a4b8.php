<?php
echo "*** Testing DateTimeZone::listAbbreviations() : basic functionality ***\n";

//Set the default time zone
date_default_timezone_set("GMT");

$abbr = DateTimeZone::listAbbreviations();

var_dump( gettype($abbr) );
var_dump( count($abbr) );

echo "\n-- Format a sample entry --\n";
var_dump( $abbr["acst"] );

?>
