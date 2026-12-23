<?php
function get_const() {
    return 42;
}

function test() {
    var_dump(get_const($undef));
}

test();
?>
