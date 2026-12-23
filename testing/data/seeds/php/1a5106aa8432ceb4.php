<?php

class TestClass {
    public $publicProp = 'public';
    protected $protectedProp = 'protected';
    private $privateProp = 'private';
}

function testMangledName($class, $property) {
    $reflection = new ReflectionProperty($class, $property);
    echo "Property: $property\n";
    echo "getName(): " . $reflection->getName() . "\n";
    echo "getMangledName(): " . $reflection->getMangledName() . "\n";
    
    $obj = new $class();
    $array = (array) $obj;
    echo "In array cast: " . (array_key_exists($reflection->getMangledName(), $array) ? "found" : "not found") . "\n";
    echo "\n";
}

testMangledName('TestClass', 'publicProp');
testMangledName('TestClass', 'protectedProp');  
testMangledName('TestClass', 'privateProp');

?>
