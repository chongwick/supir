<?php
function test($c) {
    if ($c) {
        $a[] = null;
    }
    foreach ($a as $k) {}
}
test(false);
?>
