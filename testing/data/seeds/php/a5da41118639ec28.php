<?php

#[AllowDynamicProperties]
class TestClass {
    public $public = 'public';
    protected $protected = 'protected';
    private $private = 'private';
}

$obj = new TestClass();
$obj->dynamic = 'dynamic';

echo "=== Testing ReflectionProperty from CLASS ===\n";

function testFromClass($property) {
    try {
        $reflection = new ReflectionProperty('TestClass', $property);
        echo "Property $property from class:\n";
        echo "  getName(): " . $reflection->getName() . "\n";
        echo "  getMangledName(): " . $reflection->getMangledName() . "\n";
        echo "\n";
    } catch (Throwable $e) {
        echo "Property $property from class: ", $e::class, ': ', $e->getMessage(), "\n";
    }
}

testFromClass('public');
testFromClass('protected');
testFromClass('private');
testFromClass('dynamic');

echo "=== Testing ReflectionProperty from INSTANCE ===\n";

function testFromInstance($obj, $property) {
    try {
        $reflection = new ReflectionProperty($obj, $property);
        echo "Property $property from instance:\n";
        echo "  getName(): " . $reflection->getName() . "\n";
        echo "  getMangledName(): " . $reflection->getMangledName() . "\n";
        
        $array = (array) $obj;
        echo "  Found in array cast: " . (array_key_exists($reflection->getMangledName(), $array) ? "yes" : "no") . "\n";
        echo "\n";
    } catch (Throwable $e) {
        echo "Property $property from instance: ", $e::class, ': ', $e->getMessage(), "\n";
    }
}

testFromInstance($obj, 'public');
testFromInstance($obj, 'protected');
testFromInstance($obj, 'private');

echo "=== Instance array keys ===\n";
$array = (array) $obj;
foreach (array_keys($array) as $key) {
    echo "Key: '$key'\n";
}

?>
