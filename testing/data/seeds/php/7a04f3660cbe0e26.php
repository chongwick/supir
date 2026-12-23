<?php

$a = [];
$b = [];

for ($i = 0; $i < 20000; $i++) {
    $a = [$a];
    $b = [$b];
}

try {
    var_dump($a == $b);
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

try {
    var_dump($a === $b);
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

?>
