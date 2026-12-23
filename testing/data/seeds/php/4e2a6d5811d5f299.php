<?php

function b() {
    return "b";
}

// invalid callable
var_dump(preg_replace_callback_array(
    array(
        "/a/" => 'b',
        "/b/" => 'invalid callable'), 'a'));

?>
