<?php
function test() {
    echo "";
}

$a = [];
$a[test()] ??= 1;
var_dump($a);
?>
