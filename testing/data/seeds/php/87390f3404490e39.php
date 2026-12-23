<?php

$dll = new SplDoublyLinkedList();

$dll->push(2);
$dll->push(3);

try {
    foreach($dll as $key => &$value) {
        // We should never see this output, because the "by reference" exception should be thrown in the previous line
        echo $value, PHP_EOL;
        $value *= $value;
        echo $value, PHP_EOL;
    }
} catch (\Error $e) {
    echo $e::class, ': ', $e->getMessage(), PHP_EOL;
}

?>
