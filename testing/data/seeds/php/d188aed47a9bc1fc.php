<?php
$str = <<<STR
O:9:"Attribute":1:{s:5:"flags";i:63;s:5:"flags";R:2}
STR;
var_dump(unserialize($str));
?>
