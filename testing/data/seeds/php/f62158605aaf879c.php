<?php

$array = new ArrayObject([42]);
try {
    $array->setIteratorClass(FilterIterator::class);
} catch (TypeError $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}
foreach ($array as $v) {
    var_dump($v);
}

?>
