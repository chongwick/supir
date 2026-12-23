<?php
class Foo {
    public int $bar=0;
    function __construct() {
        try {
            +$this->bar += 1.3;
        } catch(y) {
        }
    }
}
var_dump(new Foo);
?>
