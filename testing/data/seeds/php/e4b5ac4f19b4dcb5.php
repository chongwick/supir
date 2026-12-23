<?php

function test(Closure $a) {
    var_dump($a());
}


test(function() { return new stdclass; });

test(function() { });

$a = function($x) use ($y) {};
try {
    test($a);
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

test(new stdclass);

?>
