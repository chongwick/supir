<?php
function foo(?int $a = null) {
    $a -= 1;
    return $a;
}
var_dump(foo(2));
var_dump(foo(null));
?>
