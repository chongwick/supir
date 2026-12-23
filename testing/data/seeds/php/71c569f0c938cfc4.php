<?php

function test() {
    $i = 1;
    $i = $i++;
    var_dump($i);

    $i = 1;
    $i = $i--;
    var_dump($i);
}
test();

?>
