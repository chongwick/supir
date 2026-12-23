<?php

$a = array(1,2,3);

$o = new stdclass;
$o->prop = "value";

try {
    var_dump($o + $a);
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

$c = $o + $a;
var_dump($c);

echo "Done\n";
?>
