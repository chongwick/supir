<?php
class Foo {
    public function __toString() {
        return strpos('foo', 'o', 0);
    }
}
echo (string)new Foo();
?>
