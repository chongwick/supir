<?php
interface I {
}
abstract class C1 implements I {
    public function __construct($x) {
        $this->x = $x;
    }
}
class C2 extends C1 {
    public $x = 0;
}
class C3 extends C1 {
    public int $x = 0;
}
$o = new C2("abcd");
var_dump($o->x);
$o = new C3(42);
var_dump($o->x);
$o = new C3("abcd");
var_dump($o->x);
?>
