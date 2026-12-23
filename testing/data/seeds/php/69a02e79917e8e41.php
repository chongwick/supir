<?php
function test() {
    $x = false;
    $x[] = $undef;
    var_dump($x);
}
test();
?>
