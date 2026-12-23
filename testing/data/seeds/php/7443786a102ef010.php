<?php
class C {
    public int $prop = 10;
}

function f($a) {
    for ($i = 0; $i < 3; $i++) {
        @$a[0] += $i + 1;
    }
    return $a[0];
}

function g(array $a) {
    for ($i = 0; $i < 3; $i++) {
        $a[0] += $i + 1;
    }
    return $a[0];
}

function h($a) {
    for ($i = 0; $i < 3; $i++) {
        $a[2] %= $i + 1;
        $x = $a[0] %= 1;
    }
}

var_dump(f([1 => 2]));
$x = 10;
var_dump(g([&$x]), $x);
$c = new C;
var_dump(g([&$c->prop]), $c->prop);
@h([]);
?>
DONE
