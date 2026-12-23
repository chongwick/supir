<?php

class Parent1 {
    public $prop = 'parent_public';
    protected $protectedProp = 'parent_protected';
    private $privateProp = 'parent_private';
}

class Child1 extends Parent1 {
    // same visibility
    public $prop = 'child_public';
    
    // overridden visibility
    public $protectedProp = 'child_public_from_protected';
}

class Parent2 {
    protected $visibilityTest = 'parent_protected';
}

class Child2 extends Parent2 {
    // overriden visibility
    public $visibilityTest = 'child_public';
}

function testPropertyOverride($class, $property, $description) {
    echo "$description:\n";
    $reflection = new ReflectionProperty($class, $property);
    echo "  Class: $class\n";
    echo "  Property: $property\n";
    echo "  getName(): " . $reflection->getName() . "\n";
    echo "  getMangledName(): " . $reflection->getMangledName() . "\n";
    echo "  Visibility: " . ($reflection->isPublic() ? 'public' : ($reflection->isProtected() ? 'protected' : 'private')) . "\n";
    
    $obj = new $class();
    $array = (array) $obj;
    echo "  Found in array cast: " . (array_key_exists($reflection->getMangledName(), $array) ? "yes" : "no") . "\n";
    echo "\n";
}

testPropertyOverride('Parent1', 'prop', 'Parent public property');
testPropertyOverride('Child1', 'prop', 'Child public property (overrides parent public)');

testPropertyOverride('Parent1', 'protectedProp', 'Parent protected property');
testPropertyOverride('Child1', 'protectedProp', 'Child public property (overrides parent protected)');

testPropertyOverride('Parent2', 'visibilityTest', 'Parent protected property');
testPropertyOverride('Child2', 'visibilityTest', 'Child public property (overrides parent protected)');

testPropertyOverride('Parent1', 'privateProp', 'Parent private property');

echo "Child1 instance array keys:\n";
$child1 = new Child1();
$array = (array) $child1;
foreach (array_keys($array) as $key) {
    echo "  '$key'\n";
}

?>
