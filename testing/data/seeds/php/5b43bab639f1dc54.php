<?php

$a = new SplFixedArray(100);


function test(SplFixedArray &$arr) {
    print "ok\n";
}

try {
    test($a[]);
} catch (\Error $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

?>
