<?php
function f(int $p, int $q, int $k) {
    $a = [$p, $q];
    $r = ($a[$k] += 1);
    return $r;
}

function g(int $p, int $q, int $k) {
    $a = [[$p], [$q]];
    $r = ($a[$k] += [1]);
    return $r;
}
?>
