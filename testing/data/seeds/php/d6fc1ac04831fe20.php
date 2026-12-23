<?php
function test_or() {
    if (rand() % 10) {
        $a = -27;
        $b = -20;
    } else {
        $a = -7;
        $b = -10;
    }

    return $a | $b;
}

function test_and() {
    if (rand() % 10) {
        $a = -12;
        $b = -27;
    } else {
        $a = -9;
        $b = -25;
    }

    return $a & $b;
}

test_or();
test_and();
?>
