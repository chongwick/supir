<?php
class C {
    public ?string $p = null;
}
function f($n) {
    $c = new C;
    $arr = [5 => null];
    $arr[5] = &$c->p;
    $arr[5] .= dechex($n);
    return $c;
}
var_dump(f(255));
?>
