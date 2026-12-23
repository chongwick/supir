<?php
$obj = new DateInterval('P1W');
$obj->prop3 = $obj;
var_dump(json_encode($obj));
var_dump(json_last_error_msg());

$obj2 = new DateInterval('P1D');
$obj2->prop = [$obj2];
var_dump(json_encode($obj2));
var_dump(json_last_error_msg());
?>
