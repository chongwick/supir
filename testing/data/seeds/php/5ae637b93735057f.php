<?php
$arr = ['foo' => 'bar', '' => 'baz'];

var_dump(array_key_exists(null, $arr));
var_dump(array_key_exists('', $arr));
?>
