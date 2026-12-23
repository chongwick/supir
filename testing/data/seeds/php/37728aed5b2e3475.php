<?php
function lt_float(int $x) {
    if ($x < 1.0e19) {
        return $x + 1;
    }
    return 0;
}
function lt_string(int $x) {
    if ($x < "1e19") {
        return $x + 1;
    }
    return 0;
}
function le_float(int $x) {
    if ($x <= -1.0e19) {
        return 0;
    }
    return $x - 1;
}
foreach ([1, 2, 3, PHP_INT_MAX] as $v) {
    $r = lt_float($v);
}
echo "int < float: ";
var_dump($r);
foreach ([1, 2, 3, PHP_INT_MAX] as $v) {
    $r = lt_string($v);
}
echo "int < numeric string: ";
var_dump($r);
foreach ([1, 2, 3, PHP_INT_MIN] as $v) {
    $r = le_float($v);
}
echo "int <= float (false): ";
var_dump($r);
?>
