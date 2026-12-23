<?php

class Test {
    public string $x = "x";
}
function test() {
    $test = new Test();
    $ref = "y";
    $test->x =& $ref;
    $ref = 42;
    var_dump($ref);
}
test();

?>
