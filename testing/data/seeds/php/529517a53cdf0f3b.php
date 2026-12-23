<?php
function f($n) {
    $arr = [5 => []];
    $arr[5] += $n ? [1, str_repeat("a", $n)] : 1;
    return $arr;
}
var_dump(f(3));
?>
