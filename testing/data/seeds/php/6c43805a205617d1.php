<?php

class TestClass {
}

$a = 5;

echo "Non-existent class:\n";
try {
    new ReflectionProperty("NonExistentClass", "prop");
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

echo "\nWrong property parameter type:\n";
try {
    new ReflectionProperty($a, 'TestClass');
}
catch(Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

echo "\nNon-existent property:\n";
try {
    new ReflectionProperty('TestClass', "nonExistentProperty");
}
catch(Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

?>
