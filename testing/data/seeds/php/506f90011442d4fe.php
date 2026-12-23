<?php
class A {
    function __destruct() {
        try {
            throw new Exception("2");
        } catch (Throwable $e) {
            echo $e::class, ': ', $e->getMessage(), "\n";
        }
    }
}
class B {
    public $a;
    function __construct() {
        $this->a = new A();
        throw new Exception("1");
    }
}
try {
    $b = new B();
} catch(Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}
?>
