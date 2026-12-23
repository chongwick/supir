<?php
/* The array_map() loop uses the array in TYPE_ASSERT and then in FE_RESET_R.
 * The array is only known to be constant after optimization. */
function map_array() {
    return array_map(strlen(...), constant('PHP_EOL') ? ['a', 'bb'] : 1);
}
function map_int() {
    return array_map(strlen(...), constant('PHP_EOL') ? 1 : []);
}

var_dump(map_array());
try {
    map_int();
} catch (TypeError $e) {
    echo $e::class, ": ", $e->getMessage(), "\n";
}
?>
