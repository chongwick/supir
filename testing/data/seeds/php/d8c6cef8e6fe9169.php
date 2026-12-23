<?php
echo ini_get("date.timezone"), "\n";

ini_set("date.timezone", "foo");
echo ini_get("date.timezone"), "\n";

ini_set("date.timezone", "Europe/London");
echo ini_get("date.timezone"), "\n";

ini_set("date.timezone", "Mars/Valles_Marineris");
echo ini_get("date.timezone"), "\n";
?>
