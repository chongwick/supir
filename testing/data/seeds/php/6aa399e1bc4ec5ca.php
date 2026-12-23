<?php
$ary = [[0]];
for ($i = 2; $i < 5; $i++) {
    var_dump($ary[0][$i>>1]);
    $ary[0][$i] = 1;
}
?>
