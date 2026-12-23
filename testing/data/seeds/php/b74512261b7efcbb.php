<?php
function f() {
    $arr = [1, 2, 3];
    $arr["a"] += 1;
    var_dump($arr[1]);
}
f();
?>
