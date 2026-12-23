<?php
date_default_timezone_set('UTC');
$tmp = "UwNW";
for ($a = 0; $a < strlen($tmp); $a++){
    echo $tmp[$a], ': ', idate($tmp[$a], 1041808859), "\n";
}
$tmp = "UYoW";
for ($a = 0; $a < strlen($tmp); $a++){
    echo $tmp[$a], ': ', idate($tmp[$a], 1072912859), "\n";
}
?>
