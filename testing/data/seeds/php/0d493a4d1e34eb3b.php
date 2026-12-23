<?php

class A {
    public function __construct(public B $x) {
    }
}

class B {
    public A $a;

    public function __sleep()
    {
        $this->a = new A($this);
        return ['a'];
    }
}

class C {
    public B $b;

    public function __construct() {
        $this->b = new B;
    }
}

$b = new B();
$sb = serialize($b);
$stb = serialize(new B);

printf("serialized original:    %s\n", $sb);
printf("serialized temp    :    %s\n", $stb);

$c = new C;
$sc = serialize($c);
$stc = serialize(new C);

printf("serialized original:    %s\n", $sc);
printf("serialized temp    :    %s\n", $stc);

?>
