<?php

function foo() {
    return ['bar' => 'baz'];
}

var_dump(($v = foo())['bar'], $v);

?>
