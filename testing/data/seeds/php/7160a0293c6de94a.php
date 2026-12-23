<?php
function foo() {
    for ($cnt = 0; $cnt < 6; $cnt++) {
        $b = new SplFixedArray(1);
        $b[0] = $a;
        $g = &$b[0];
        $b = new SplFixedArray(1);
        $b[0] = $b;
        $g = &$b[0];
    }
}
@foo();
?>
DONE
