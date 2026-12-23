<?php
class ParentA { public static int $x = 42; }
class ParentB { public static string $x = "str"; }
trait T {
    public function get() { return parent::$x; }
}
class A extends ParentA { use T; }
class B extends ParentB { use T; }
var_dump((new A)->get(), (new A)->get(), (new B)->get());
?>
