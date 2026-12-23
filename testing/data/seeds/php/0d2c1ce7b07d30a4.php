<?php

class C {
    public $b;
    public $c;
}

$reflector = new ReflectionClass(C::class);

$obj = $reflector->newLazyProxy(function ($obj) {
    $obj->b = 4;
    throw new Exception();
});

try {
    $reflector->initializeLazyObject($obj);
} catch (Exception $e) {
    $reflector->getProperty('b')->skipLazyInitialization($obj);
}

var_dump($obj);

?>
