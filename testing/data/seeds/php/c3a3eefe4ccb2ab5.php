<?php

final class Foo {
    public $foo;

    public function __unserialize(array $foo)
    {
        $this->foo = unserialize($foo['bar']);
    }

    public function __serialize(): array
    {
        return [
            'bar' => serialize($this->foo) . 'garbage',
        ];
    }
}

$f = new Foo;
$f->foo = ['a', 'b', 'c'];

var_dump(unserialize(serialize($f) . 'garbage'));

?>
