<?php
trait T {
    public function callSelf() {
        return self::method();
    }
}

class A {
    use T;

    public static function method() {
        return 'A';
    }
}

class B {
    use T;

    public function method() {
        var_dump($this);
        return 'B';
    }
}

$a = new A;
$b = new B;

for ($i = 0; $i < 4; $i++) var_dump($a->callSelf());
for ($i = 0; $i < 4; $i++) var_dump($b->callSelf());
var_dump($a->callSelf());
?>
