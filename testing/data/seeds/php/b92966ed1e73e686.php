<?php
class A {
    public $p = ['x' => 1];
    public function __isset($n) { return true; }
    public function __get($n) { return ['x' => 42]; }
    function f($n) {
        $s = 0;
        for ($i = 0; $i < $n; $i++) {
            $s += $this->p['x'] ?? 1000;
        }
        return $s;
    }
}

// The trace is recorded and compiled while the property is initialized...
var_dump((new A)->f(100));

// ... and then executed after the property was unset(), so the fetch has to
// go through __isset()/__get() instead of yielding NULL.
$a = new A;
unset($a->p);
var_dump($a->f(100));
?>
