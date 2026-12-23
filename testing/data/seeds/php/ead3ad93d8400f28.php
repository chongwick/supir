<?php
function test($a) {
    $n = 0;
    foreach ($a as &$x) {
        switch ($x) {
            case "a": case "b": $n++; break;
        }
    }
    return $n;
}
var_dump(test(["a", "b", "c"]));
var_dump(test([1]));
?>
