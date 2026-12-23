<?php
trait T {
    public function outer() { return self::inner(); }
    public function inner() { return static::class; }
}
class B { use T; }
var_dump((new B)->outer(), (new B)->outer());
?>
