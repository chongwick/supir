<?php
class Box {
    public $v = 1;
    public float $f = 1;
    public string $s = "";
}

function sink($x) {
    return $x;
}

function work(&$x, $y) {
    return sink($x = $y + 2);
}

$o = new Box;
foreach (['v', 'v', 'v', 'f', 's'] as $p) {
    var_dump(work($o->$p, 3));
}
var_dump($o->f, $o->s);
?>
