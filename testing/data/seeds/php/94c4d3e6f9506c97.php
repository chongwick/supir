<?php

$a = array(1,2,3);

try {
    var_dump($a + 5);
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

$c = $a + 5;
var_dump($c);

echo "Done\n";
?>
