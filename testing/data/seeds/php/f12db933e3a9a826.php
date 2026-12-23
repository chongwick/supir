<?php
class D {
    function __destruct() {
        echo "dtor\n";
    }
}

set_error_handler(function () {
    $GLOBALS["a"] = null;
    return true;
});

function test() {
    $GLOBALS["a"] = [];
    $a = &$GLOBALS["a"];
    $a[1.5] = new D;
    var_dump($a);
}

test();
?>
