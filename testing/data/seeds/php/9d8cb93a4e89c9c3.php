<?php

class A {
    private $x;
    public function getIncrementor() {
        return function() { $this->x++; };
    }
}
$a = new A();
$f = $a->getIncrementor();
$c = new stdClass();
$f();
$f2 = Closure::bind($f, $c);
$f2();
$f2();

var_dump($c);

?>
