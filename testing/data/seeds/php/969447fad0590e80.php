<?php

$a = new SplFixedArray(100);

try {
    $b = &$a[];
} catch (Error $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

print "ok\n";

?>
