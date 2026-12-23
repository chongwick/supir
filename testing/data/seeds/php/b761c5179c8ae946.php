<?php
class A implements ArrayAccess {
    public $d = [];
    function offsetGet($o): mixed { return $this->d[$o] ?? null; }
    function offsetSet($o, $v): void { $this->d[$o] = $v; }
    function offsetExists($o): bool { return isset($this->d[$o]); }
    function offsetUnset($o): void {}
}
function f($n) {
    $a = new A;
    $a[5] .= dechex($n);
    return $a->d;
}
var_dump(f(255));
?>
