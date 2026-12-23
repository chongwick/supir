<?php
function f($n) {
    $arr = [5 => null];
    $arr[5] .= dechex($n);
    return $arr;
}
var_dump(f(255));
?>
