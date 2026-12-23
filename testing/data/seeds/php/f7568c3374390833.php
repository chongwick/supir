<?php
class Foo {
    public readonly int $bar;

    public function __construct() {
        $this->bar = 1;
        var_dump($this->bar--);
    }
}

new Foo();
?>
