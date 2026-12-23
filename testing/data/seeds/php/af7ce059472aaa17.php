<?php
$d = new DateTime("2018-10-09 09:56:45.412000");
var_dump($s = $d->format(DateTime::RFC3339_EXTENDED));

$d2 = DateTime::createFromFormat(DateTime::RFC3339_EXTENDED, $s);
var_dump($d2);
?>
