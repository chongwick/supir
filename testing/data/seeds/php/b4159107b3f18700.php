<?php
function f() {
    $i = 0;
    do {
        $i = ($i + 1) & 255;
    } while ($i < 2 || $i > 200);
    return $i;
}
var_dump(f());
?>
