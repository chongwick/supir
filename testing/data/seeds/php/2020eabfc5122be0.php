<?php

class A {
    public function __construct() { return ''; }
    public function __destruct() { return ''; }
}

class B {
    public function __construct() { return $this->voidMethod(); }
    public function __destruct() { return $this->voidMethod(); }

    public function voidMethod(): void { }
}

class Gen {
    public function __construct() { yield ''; }
    public function __destruct() { yield ''; }
}

?>
