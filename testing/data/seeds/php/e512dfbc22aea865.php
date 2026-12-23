<?php
function test($cond): ?int {
    if ($cond) {
        $i = 'foo';
    }
    return $i;
}

var_dump(test(false));
var_dump(test(false));
?>
