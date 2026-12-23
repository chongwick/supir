<?php

function first(array $a) {
    foreach ($a as $v) { break; }
    return $v;
}

for ($i = 0; $i < 4; $i++) {
    var_dump(first([$i, 2, 3]));
}

?>
