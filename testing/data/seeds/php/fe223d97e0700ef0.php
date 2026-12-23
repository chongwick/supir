<?php

$a = 1; $b = 2; $c = 3;
[$a, $b] = [$b, $a];
var_dump($a, $b);

[$a, $b, $c] = [$b, $c, $a];
var_dump($a, $b, $c);

list($a, $b) = array($b, $a);
var_dump($a, $b);

[$a, $a] = [1, 2];
var_dump($a);

$a = 1;
[$a, $b] = [2, $a];
var_dump($a, $b);

[$a, $b,] = [$b, $a,];
var_dump($a, $b);

class P { public $a = 1; public $b = 2; public static $c = 3; public static $d = 4; }
$p = new P;
[$p->a, $p->b] = [$p->b, $p->a];
[P::$c, P::$d] = [P::$d, P::$c];
var_dump($p->a, $p->b, P::$c, P::$d);

$x = [1, 2];
[$x[0], $x[1]] = [$x[1], $x[0]];
var_dump($x);

[$GLOBALS['g']] = [5];
var_dump($g);

$a = 1; $b = 2;
[$a, $b] = [1 => 'one', 0 => 'zero'];
var_dump($a, $b);

$a = 1; $b = 2;
[[$a, $b], $c] = [[$b, $a], 3];
var_dump($a, $b, $c);

$r = [$a, $b] = [7, 8];
var_dump($r, $a, $b);

$a = 1;
[$f, $a] = [fn() => $a, 2];
var_dump($f());

for ([$a, $b] = [1, 2], $i = 0; $i < 3; $i++, [$a, $b] = [$b, $a + $b]) {
    echo "$a $b\n";
}
for ($i = 0; [$a, $b] = [$b, $a], $i < 2; $i++) {
    echo "$a $b\n";
}
for ($i = 0; [$x, $y] = [$i, $i * 2]; $i++) {
    if ($i > 1) break;
    echo "$x $y\n";
}

?>
