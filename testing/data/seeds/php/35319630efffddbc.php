<?php
#[AllowDynamicProperties]
class A implements IteratorAggregate {
    function __construct() {
        $this->{'x'} = 1;
    }

    function getIterator(): Traversable {
        return new ArrayIterator($this);
    }
}

$obj = new A;

foreach ($obj as $k => &$v) {
    $v = 3;
}

var_dump($obj);
?>
