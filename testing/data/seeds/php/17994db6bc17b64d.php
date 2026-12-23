<?php
try {
    $rf = new ReflectionFunction('is_file');
    var_dump($rf->isDisabled());
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

$rf = new ReflectionFunction('is_string');
var_dump($rf->isDisabled());
?>
