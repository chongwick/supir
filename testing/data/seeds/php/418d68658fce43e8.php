<?php
$vars = ['a' => []];
parse_str('a[1]=1', $vars);
var_dump($vars['a']);
?>
