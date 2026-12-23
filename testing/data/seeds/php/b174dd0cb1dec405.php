<?php
$var="This is a string";

$dummy="";
unset($dummy);

foreach($var['0nosuchkey'] as $v) {
}
?>
