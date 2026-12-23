<?php

$ao = new ArrayObject([1, 2, 3]);
try {
    $ao->exchangeArray(new DateInterval('P1D'));
} catch (Exception $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}
var_dump($ao);

?>
