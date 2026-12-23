<?php
function byVal($value) {
    $value = (int) $value + 1000;
    return $value;
}

function byRef(&$value) {
    $value = (int) $value + 1;
    return $value;
}

$fns = ['byVal', 'byRef'];
$arr = [10, 20];
for ($i = 0; $i < 120; $i++) {
    $f = $fns[$i % 2];
    $f($arr[1]);
    $f($arr[0]);
}

var_dump($arr[0], $arr[1]);
?>
