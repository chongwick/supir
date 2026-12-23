<?php
function test() {
    $a = 1;
    $b = 2;
    return [$a <=> $b, $b <=> $a];
}
var_dump(test());
?>
