<?php
function test() {
    $x = false;
    $x[$undefKey] = $undef;
    var_dump($x);
}
test();
?>
