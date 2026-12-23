<?php

$ary = [
    ['string'],
    [new stdClass],
];

class RecursiveArrayIteratorAggregated implements IteratorAggregate {
    public RecursiveArrayIterator $it;
    function __construct(array $it) {
        $this->it = new RecursiveArrayIterator($it);
    }
    function getIterator(): Traversable {
        return $this->it;
    }
}

$it = new RecursiveArrayIteratorAggregated($ary);
try {
    foreach(new RecursiveTreeIterator($it) as $k => $v) {
        echo "[$k] => $v\n";
    }
} catch (Error $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

?>
