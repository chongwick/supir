<?php

$a = new SplFixedArray(10);

try {
    $a[] = 1;
} catch (Error $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

?>
