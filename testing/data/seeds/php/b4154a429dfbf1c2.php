<?php
function test() {
    for ($i = 0; $i < 10; $i++) {
        list($a, $b) = 1 ? 1 : 2;
    }
}
test();
?>
DONE
