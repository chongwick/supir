<?php

class Plain { const X = 1; }

enum NotBacked { case A; }

enum Backed: int {
    case A = 1;
    const C = 2;
}

class U extends ReflectionEnumUnitCase {
    public function __construct($class, $const) {
        ReflectionClassConstant::__construct($class, $const);
    }
}

class B extends ReflectionEnumBackedCase {
    public function __construct($class, $const) {
        ReflectionClassConstant::__construct($class, $const);
    }
}

foreach ([[U::class, 'Plain', 'X'], [B::class, 'NotBacked', 'A'], [B::class, 'Backed', 'C']] as [$reflector, $class, $const]) {
    try {
        new $reflector($class, $const);
    } catch (Throwable $e) {
        echo $e::class, ': ', $e->getMessage(), "\n";
    }
}

$r = new B('Backed', 'A');
var_dump($r->getEnum()->name, $r->getValue(), $r->getBackingValue());

try {
    $r->__construct('NotBacked', 'A');
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}
var_dump($r->getBackingValue());

?>
