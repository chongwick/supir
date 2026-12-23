<?php
function get_const() {
    return 42;
}

function test() {
    foo(get_const());
}

if (true) {
    function foo(&$ref) {}
}

test();
?>
OK
