<?php
function test() {
    $array = range(1, "2");

    foreach ($array as $i) {
        var_dump($i + 1);
    }
}

test();
?>
