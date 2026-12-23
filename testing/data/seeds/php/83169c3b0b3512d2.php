<?php

class C {
    public $y;
}

function test($obj, $name) {
    foreach ($obj as $$name) {
        var_dump($$name);
    }
}

$y = 42;
$obj = new C;
$obj->y = &$y;
test($obj, '');

?>
