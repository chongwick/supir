<?php

function reflectProperty($classOrObj, $property, $className = null) {
    $className ??= $classOrObj;
    $propInfo = new ReflectionProperty($classOrObj, $property);
    echo "**********************************\n";
    echo "Reflecting on property $className::$property\n\n";
    echo "isDefault():\n";
    var_dump($propInfo->isDefault());
    echo "isDynamic():\n";
    var_dump($propInfo->isDynamic());
    echo "getModifiers():\n";
    var_dump($propInfo->getModifiers());
    echo "getDeclaringClass():\n";
    var_dump($propInfo->getDeclaringClass());
    echo "getDocComment():\n";
    var_dump($propInfo->getDocComment());
    echo "\n**********************************\n";
}

#[AllowDynamicProperties]
class TestClass {
    public $pub;
    static public $stat = "static property";
    /**
     * This property has a comment.
     */
    protected $prot = 4;
    private $priv = "keepOut";
}

reflectProperty("TestClass", "pub");
reflectProperty("TestClass", "stat");
reflectProperty("TestClass", "prot");
reflectProperty("TestClass", "priv");

$obj = new TestClass();
$obj->dyn = 'dynamic';
reflectProperty($obj, "dyn", "TestClass");

?>
