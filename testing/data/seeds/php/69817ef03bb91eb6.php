<?php
$str = 'lower UPPER';
var_dump(preg_replace('/[\p{L}\p{Arabic}]/', '0', $str));
var_dump(preg_replace('/[^\p{L}\p{Arabic}]/', '0', $str));
?>
