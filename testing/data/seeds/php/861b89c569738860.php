<?php

class bad1 implements IteratorAggregate {
    #[ReturnTypeWillChange]
    function getIterator() {
        return null;
    }
}

class bad2 implements IteratorAggregate {
    #[ReturnTypeWillChange]
    function getIterator() {
        return new stdClass;
    }
}

class bad3 implements IteratorAggregate {
    #[ReturnTypeWillChange]
    function getIterator() {
        return 1;
    }
}

class bad4 implements IteratorAggregate {
    #[ReturnTypeWillChange]
    function getIterator() {
        return array(1,2,3);
    }
}


function f($className) {
    try {
        foreach (new $className as $k=>$v) {
            echo "$k => $v\n";
        }
    } catch (Exception $e) {
            echo $e::class, ': ', $e->getMessage(), ' on line ', $e->getLine(), "\n";
    }
}

f("bad1");
f("bad2");
f("bad3");
f("bad4");

?>
