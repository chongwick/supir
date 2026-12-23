<?php
function f($c) {
    $b = $c ? [-5 => 1, -6 => 2, -7 => 3] : [-7 => 2];
    $a = [...$b];
    foreach ($a as $k => $v) {
        echo "$k => $v\n";
    }
}
f(true);
?>
