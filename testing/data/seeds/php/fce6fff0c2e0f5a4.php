<?php

class Foo {
    public function test(): self {
    }
}

class Bar extends Foo {
    public function test(): parent {
    }
}

?>
===DONE===
