<?php
$result = date_parse(str_repeat("\x01", 4 * 1024 * 1024));
var_dump(count($result['errors']));
echo $result['errors'][-1], "\n";
?>
