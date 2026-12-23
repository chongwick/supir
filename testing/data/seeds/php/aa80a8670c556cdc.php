<?php
function right($x, $y) {
    $a = $x + $y;
    return $x - $y;
}
function driver($x, $y) {
    $xr = &$x;
    $yr = &$y;
    for ($i = 0; $i < 300; $i++) {
        $r = right($x, $y);
    }
    return $r;
}
var_dump(driver(3, 2));
var_dump(driver(3.5, 2.5));
?>
