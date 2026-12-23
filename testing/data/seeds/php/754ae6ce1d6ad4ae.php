<?php
/*
 * Pass temporary variables to prev() to test behaviour
 */

function f() {
    $array  = array(1,2);
    end($array);
    return $array;
}

echo "\n-- Passing an indirect temporary variable --\n";
var_dump(prev(f()));

?>
