<?php
function f() {
    $arr = [10, 11];
    for ($i = 2; $i >= 0; $i--) {
        $arr['b'] = true;
        echo $i, ":\n";
        var_dump($arr[$i]);
    }
}
f();
?>
