<?php
function test() {
    $a = $y = null;
    for($cnt = 0; $cnt < 6; $cnt++) {
        $e = $a-- + $a *= $a;
        $a-- + $y -= $e;
        $a-- + $a *= $a;
        $a-- + $a *= $a;
    }
}
test();
?>
DONE
