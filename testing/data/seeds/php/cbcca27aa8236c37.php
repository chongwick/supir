<?php

$ao = new ArrayObject([1, 2, 3]);
$other = new ArrayObject([4, 5, 6]);
$i = 0;
$ao->uasort(function($a, $b) use ($ao, $other, &$i) {
    if ($i++ == 0) {
        try {
            $ao->__construct($other);
        } catch (Error $e) {
            echo $e::class, ': ', $e->getMessage(), "\n";
        }
    }
    return $a <=> $b;
});
var_dump($ao);

?>
