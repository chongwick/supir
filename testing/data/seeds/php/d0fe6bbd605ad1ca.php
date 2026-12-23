<?php

abstract class A {
    abstract function foo();
}

class B extends A {
    function foo() {}

    function test() {
        var_dump(is_callable(['A', 'foo']));
    }
}

(new B)->test();
?>
