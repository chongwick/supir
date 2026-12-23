<?php
$reflection = new ReflectionClass('Generator');
try {
    $generator = $reflection->newInstanceWithoutConstructor();
    var_dump($generator);
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

$generator  = $reflection->newInstance();
var_dump($generator);
?>
