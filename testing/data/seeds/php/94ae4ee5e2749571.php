<?php

class Test {
    public $x = 42;
    public function __sleep() {
        $name = 'x';
        return [&$name];
    }
}

var_dump(serialize(new Test));

?>
