<?php

try {
    $a = new SplFixedArray(0);
    echo $a[0]++;
} catch (Exception $e) {
    echo $e::class, ': ', $e->getMessage(), PHP_EOL;
}

?>
