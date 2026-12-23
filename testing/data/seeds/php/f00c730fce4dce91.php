<?php
$arr = ['foo' => 'bar', '' => 'baz'];

echo $arr[null] . "\n";

$arr[null] = 'new_value';
echo $arr[''] . "\n";

var_dump(isset($arr[null]));

unset($arr[null]);
var_dump(isset($arr['']));
?>
