<?php
date_default_timezone_set("America/Toronto");

$t = mktime(0,0,0,1,1,2922770265);

var_dump(date("r", $t));

echo "OK\n";
?>
