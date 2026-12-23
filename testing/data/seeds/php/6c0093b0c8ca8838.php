<?php

Class returnNull implements Countable {
    function count(): int {
        return 0;
    }
}

Class returnString implements Countable {
    #[ReturnTypeWillChange]
    function count() {
        return "hello";
    }
}

Class returnObject implements Countable {
    #[ReturnTypeWillChange]
    function count() {
        return new returnObject;
    }
}

Class returnArray implements Countable {
    #[ReturnTypeWillChange]
    function count() {
        return array(1,2,3);
    }
}

Class throwException implements Countable {
    #[ReturnTypeWillChange]
    function count() {
        throw new Exception('Thrown from count');
    }
}


echo "Count returns null:\n";
var_dump(count(new returnNull));

echo "Count returns a string:\n";
var_dump(count(new returnString));

echo "Count returns an object:\n";
var_dump(count(new returnObject));

echo "Count returns an array:\n";
var_dump(count(new returnArray));

echo "Count throws an exception:\n";
try {
    echo count(new throwException);
} catch (Exception $e) {
    echo $e::class, ': ', $e->getMessage(), PHP_EOL;
}

?>
