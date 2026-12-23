<?php
class Foo {
    function __construct() {
        Some::foo($this);
    }
}
class Some {
    static function foo() {
    }
}
new Foo;
?>
DONE
