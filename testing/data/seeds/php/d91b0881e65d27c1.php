<?php
class ParentA {
    public static function method() {
        return 'parent A';
    }
}

class ParentB {
    public static function method() {
        return 'parent B';
    }
}

trait T {
    public function callParent() {
        return parent::method();
    }

    public function callSelf() {
        return self::method();
    }
}

class A extends ParentA {
    use T;

    public static function method() {
        return 'self A';
    }
}

class B extends ParentB {
    use T;

    public static function method() {
        return 'self B';
    }
}

$a = new A;
$b = new B;

for ($i = 0; $i < 4; $i++) {
    var_dump($a->callParent());
}
var_dump($b->callParent());
var_dump($b->callParent());
var_dump($a->callParent());

for ($i = 0; $i < 4; $i++) {
    var_dump($a->callSelf());
}
var_dump($b->callSelf());
var_dump($b->callSelf());
var_dump($a->callSelf());
?>
