<?php
$v = 'value';
$ref = &$v;

var_dump(http_build_query([$ref]));
?>
