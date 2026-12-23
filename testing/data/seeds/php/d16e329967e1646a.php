<?php
function f($n) {
    $arr = [5 => null];
    $r = &$arr[5];
    $arr[5] .= dechex($n);
    return $r;
}
var_dump(f(255));
?>
