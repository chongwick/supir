<?php
$a = [&$a];
try {
    $a === [[]];
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}
try {
    [[]] === $a;
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}
var_dump($a === $a);
?>
