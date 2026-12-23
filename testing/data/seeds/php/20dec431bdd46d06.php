<?php
function test() {
    $a = 42;
    $a = array($a);
    var_dump($a);

    $a = 42;
    $a = array($a => 24);
    var_dump($a);

    $a = 42;
    $a = array($a, 24);
    var_dump($a);

    $a = 42;
    $a = array(24, $a);
    var_dump($a);
}
test();
?>
