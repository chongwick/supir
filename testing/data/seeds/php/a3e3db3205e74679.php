<?php
function test() {
    for($i=0; $i<10; $i++) {
        $a[] &= $y;
        $a = null;
        $a[] =& $y;
     }
}
test();
?>
DONE
