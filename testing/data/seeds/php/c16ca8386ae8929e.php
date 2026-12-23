<?php

function f() {
    [$a, $b] = [$u0, $u1];
    var_dump($a, $b);

    [$a,
     $b] = [
        $u2,
        $u3];
    var_dump($a, $b);
}
f();

?>
