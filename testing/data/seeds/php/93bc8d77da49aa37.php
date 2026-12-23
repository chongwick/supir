<?php
date_default_timezone_set('GMT0');
$tmp = "UYozymndjHGhgistwNLBIW";
for($a = 0;$a < strlen($tmp); $a++){
    echo $tmp[$a], ': ', idate($tmp[$a], 1043324459)."\n";
}
?>
