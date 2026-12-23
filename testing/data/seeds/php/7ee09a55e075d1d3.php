<?php
$result = parse_ini_string('variable = -00 20 30', false, INI_SCANNER_TYPED);
var_dump($result['variable']);
?>
