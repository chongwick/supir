<?php
class C {
    public int $prop = 0;
}

function f($n) {
    global $g, $h;
    $g += $n;
    $h += $n;
}

f(2);
var_dump($g, $h);

$c = new C;
$g =& $c->prop;
f(3);
var_dump($c->prop, $h);
?>
