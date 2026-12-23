<?php
function pre_inc($a)  { $v = $a; $x = &$v; $out = []; for ($i = 0; $i < 4; $i++) { $out[] = ++$x; } return $out; }
function post_inc($a) { $v = $a; $x = &$v; $out = []; for ($i = 0; $i < 4; $i++) { $out[] = $x++; } return $out; }
function pre_dec($a)  { $v = $a; $x = &$v; $out = []; for ($i = 0; $i < 4; $i++) { $out[] = --$x; } return $out; }
function glob_inc($a) { global $g; $g = $a; $out = []; for ($i = 0; $i < 4; $i++) { $out[] = ++$g; } return $out; }
function stat_inc($a) { static $s; $s = $a; $out = []; for ($i = 0; $i < 4; $i++) { $out[] = ++$s; } return $out; }

class P { public float|string $t = ''; }
function typed_ref_inc($a) {
    $o = new P; $o->t = $a; $x = &$o->t; $out = [];
    for ($i = 0; $i < 4; $i++) { $out[] = $x++; }
    return $out;
}

foreach (['pre_inc', 'post_inc', 'pre_dec', 'glob_inc', 'stat_inc'] as $f) {
    for ($n = 0; $n < 20; $n++) {
        $f(1.5);
    }
    echo $f, ' ', json_encode($f(5)), "\n";
}
for ($n = 0; $n < 20; $n++) {
    typed_ref_inc(1.5);
}
echo 'typed_ref_inc ', json_encode(typed_ref_inc("2.5")), "\n";
?>
