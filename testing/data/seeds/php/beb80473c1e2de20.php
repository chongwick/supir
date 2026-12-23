<?php
function test() {
    $a = PHP_INT_MIN;
    $b = 0;
    while ($b++ < 2) {
        $a = (int) ($a-- + $a - $b);
    }
    return $a;
}
var_dump(test());
?>
