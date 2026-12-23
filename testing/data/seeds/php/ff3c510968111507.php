<?php

function test(int $i) : int {
    if ($i == 1) {
        $x = $i + 1;
    }
    return $i;
}
var_dump(test(42));

?>
