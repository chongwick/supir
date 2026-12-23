<?php

$stor = new SplObjectStorage();
$obj = new stdClass;
$stor[$obj] = 1;

$tmp = $stor->__debugInfo();
$tmp2 = $tmp[array_key_first($tmp)];
unset($tmp); // Drop $tmp2 RC to 1
$tmp2[0]['obj'] = new stdClass;
var_dump($tmp2);

?>
