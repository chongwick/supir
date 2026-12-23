<?php

function test() {
    // strlen("abcd") == 4 is relevant
    parse_str('abcd=1', $array);
    var_dump($array);
}

test();

?>
