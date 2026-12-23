<?php

function test() {
    $foo = "test";
    var_dump($foo ?? "default");

    $null = null;
    var_dump($null ?? 3);
    var_dump($null ?? new stdClass);
}
test();

?>
