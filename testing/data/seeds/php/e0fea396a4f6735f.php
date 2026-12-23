<?php

function test($x) {
    $y = (array) $x;
    var_dump(is_array($y));
}

$ary = [1, 2];
$ary[] = 3;
test($ary);
$ary[] = 4;
var_dump($ary);

?>
