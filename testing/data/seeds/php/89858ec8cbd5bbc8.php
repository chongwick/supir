<?php

$x = fn(): never => throw new \Exception('Here');

try {
    var_dump($x());
} catch (\Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

try {
    assert((fn(): never => 42) && false);
} catch (\Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

?>
