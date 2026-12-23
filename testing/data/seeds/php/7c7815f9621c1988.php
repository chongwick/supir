<?php
function test() {
    var_dump(
        array_key_exists(true, [1 => null]),
        array_key_exists(false, [1 => null]),
        array_key_exists(-1.0, [-1 => null]),
        array_key_exists(2.0, [1 => null]),
        array_key_exists(NAN, [0 => null]),
        array_key_exists(null, ['' => null]),
    );
}
?>
