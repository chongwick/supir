<?php
Class c {
    private $a;
    static private $b;
    public ?int $c = 42;
    public Foo $d;
}

class d extends c {}

echo new ReflectionClass("c"), "\n";
echo new ReflectionClass("d"), "\n";
?>
