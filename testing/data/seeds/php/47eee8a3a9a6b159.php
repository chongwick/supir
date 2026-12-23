<?php
function test() {
    for ($i = 0; $i < 2; $i++) {
        $obj->x;
        $obj = new stdClass;
    }
}
test();

class Test {
    public int $x = 1;
}

function test2() {
    for ($i = 0; $i < 2; $i++) {
        $obj->x;
        $obj = new Test;
    }
}
test2();
?>
DONE
