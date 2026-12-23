<?php
function f($c) {
    $arr = [0 => 'x', 5 => 'y'];
    $arr['a'][32] = 1;
    $r = 0;
    for ($i = 0; $i < 100; $i++) {
        $r += isset($arr[0][$c]);
    }
    var_dump($r);
}
for ($k = 0; $k < 3; $k++) {
    f(0);
}
?>
