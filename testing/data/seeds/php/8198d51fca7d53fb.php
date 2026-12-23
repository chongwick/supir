<?php
$obj = new stdClass;
$obj->p =& $obj;
var_export($obj, true);

?>
