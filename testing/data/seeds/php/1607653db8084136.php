<?php

class Test implements Iterator {
    function foo() {
        echo __METHOD__ . "()\n";
    }
    function rewind(): void {}
    function valid(): bool {}
    function current(): mixed {}
    function key(): mixed {}
    function next(): void {}
}

class TestIteratorIterator extends IteratorIterator {
    function __destruct() {
        echo __METHOD__ . "()\n";
        $this->foo();
    }
}

$obj = new TestIteratorIterator(new Test);
$obj->foo();
unset($obj);

?>
