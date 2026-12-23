<?php

class C {
    public $x = 0;
    function __isset($n) {
        global $g;
        $g = $this;
        return true;
    }
}

function f() {
    $o = new C;
    isset($o->foo);
    $o->x = 42;
}

f();
var_dump($g->x);

#[AllowDynamicProperties]
class F {
    function __isset($n) {
        $this->x = 2;
        return true;
    }
}

function i() {
    $o = new F;
    $o->x = 1;
    isset($o->foo);
    var_dump($o->x);
}
i();

?>
