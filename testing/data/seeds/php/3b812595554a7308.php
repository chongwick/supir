<?php
class Foo {
    protected $arr;
    public function init($a) {
        $this->arr =& $a;
        if (isset($a[0])) {
            return 1;
        } else {
            return 2;
        }
    }
}
$x = new Foo();
var_dump($x->init([1]));
?>
