<?php
function test($b) {
    $a = "0";
    $i = 0;
    while (is_numeric($a)) {
        $a .= $b;
        $a--;
        $i .= $a;
        $i++;
    }
    var_dump($a, $i);
}
test("0");
?>
