<?php
$refInt = 1;
$refStr = '42';
$bigStrThenInt = [];
for ($i = 0; $i < 100; $i++) {
    $bigStrThenInt[] = (string) $i;
}
$bigStrThenInt[] = 50;
$bigStrThenInt[] = 200;
$bigStrThenInt[] = '200';

var_dump(array_unique(['1', 1, '1', '01', 'a', 'a']));
var_dump(array_unique([1, '1', '01', 1.0, '1.0']));
var_dump(array_unique([1.0, 1, '1']));
var_dump(array_unique(['a', 'b', &$refInt, '1', &$refStr, 42]));
var_dump(array_unique(['-5', -5, '-0', 0, '0']));
var_dump(array_unique([PHP_INT_MIN, (string) PHP_INT_MIN, PHP_INT_MAX, (string) PHP_INT_MAX]));
var_dump(array_unique([str_repeat('9', 30), PHP_INT_MAX, str_repeat('9', 30)]));
var_dump(count(array_unique($bigStrThenInt)));
var_dump(array_unique(['key', '42', '042', 42, 'key', '042', 43, '43']));

$shifted = [];
for ($i = 0; $i < 64; $i++) {
    $v = $i << 20;
    $shifted[] = $v;
    $shifted[] = (string) $v;
}
var_dump(count(array_unique($shifted)));
?>
