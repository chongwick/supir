<?php

class MyIteratorAggregate implements IteratorAggregate {
    #[ReturnTypeWillChange]
    function getIterator() {
        return null;
    }
}

try {
    new RecursiveIteratorIterator(new MyIteratorAggregate);
} catch (LogicException $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

?>
