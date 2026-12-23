<?php
echo "*** Testing DateTimeZone::listIdentifiers() : basic functionality ***\n";

//Set the default time zone
date_default_timezone_set("GMT");

$zones = DateTimeZone::listIdentifiers();
echo "Check return tpe is ARRAY\n";
var_dump(is_array($zones));

echo "Check array contains some common timezones\n";
var_dump(in_array("Europe/London", $zones));
var_dump(in_array("America/New_York", $zones));
var_dump(in_array("UTC", $zones));

?>
