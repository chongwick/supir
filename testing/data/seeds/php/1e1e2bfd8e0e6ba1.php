<?php

final class Foo implements Serializable {
    public $foo;

    public function unserialize(string $foo)
    {
        $this->foo = unserialize($foo);
    }

    public function serialize(): string
    {
        return serialize($this->foo) . 'garbage';
    }
}

$f = new Foo;
$f->foo = ['a', 'b', 'c'];

var_dump(unserialize(serialize($f) . 'garbage'));

?>
