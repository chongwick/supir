<?php

echo "=== Testing stdClass with dynamic properties ===\n";
$stdObj = new stdClass();
$stdObj->prop1 = 'value1';
$stdObj->{'special-name'} = 'special value';
$stdObj->{'123numeric'} = 'numeric start';

function testDynamicProperty($obj, $property, $description) {
    try {
        $reflection = new ReflectionProperty($obj, $property);
        echo "$description:\n";
        echo "  getName(): " . $reflection->getName() . "\n";
        echo "  getMangledName(): " . $reflection->getMangledName() . "\n";
        
        $array = (array) $obj;
        echo "  Found in array cast: " . (array_key_exists($reflection->getMangledName(), $array) ? "yes" : "no") . "\n";
        echo "\n";
    } catch (Throwable $e) {
        echo "$description: ", $e::class, ': ', $e->getMessage(), "\n";
    }
}

testDynamicProperty($stdObj, 'prop1', 'stdClass property prop1');
testDynamicProperty($stdObj, 'special-name', 'stdClass property with special name');
testDynamicProperty($stdObj, '123numeric', 'stdClass property starting with number');

echo "=== Testing edge cases ===\n";
$numericObj = (object)[true];
testDynamicProperty($numericObj, '0', 'Property name as number');

$nullByteObj = (object)["foo\0" => true];
testDynamicProperty($nullByteObj, "foo\0", 'Property name with null byte');

$invalidObj = (object)["::" => true];
testDynamicProperty($invalidObj, '::', 'Invalid property name');

echo "=== Testing regular class with dynamic properties ===\n";
#[AllowDynamicProperties]
class TestClass {
    public $existing = 'existing';
}

$obj = new TestClass();
$obj->dynamic = 'dynamic value';
$obj->anotherDynamic = 'another dynamic';

testDynamicProperty($obj, 'dynamic', 'Regular class dynamic property');
testDynamicProperty($obj, 'anotherDynamic', 'Regular class another dynamic property');

$reflection = new ReflectionProperty($obj, 'existing');
echo "Regular property:\n";
echo "  getName(): " . $reflection->getName() . "\n";
echo "  getMangledName(): " . $reflection->getMangledName() . "\n";

echo "\n=== Testing ReflectionProperty from class vs instance ===\n";
try {
    $reflection = new ReflectionProperty('TestClass', 'dynamic');
    echo "This should not be reached\n";
} catch (Throwable $e) {
    echo 'Expected exception for class-based reflection: ', $e::class, ': ', $e->getMessage(), "\n";
}

try {
    $reflection = new ReflectionProperty($obj, 'dynamic');
    echo "Instance-based reflection works: " . $reflection->getMangledName() . "\n";
} catch (Throwable $e) {
    echo 'Unexpected exception: ', $e::class, ': ', $e->getMessage(), "\n";
}

?>
