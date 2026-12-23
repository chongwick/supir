<?php
function test() {
    for ($i = 0; $i < 10; $i++) {
        $a = $a += $a < true;
        $a += $a;
        $a = [];
        $a['b'] += 1;
    }
}
test();
?>
