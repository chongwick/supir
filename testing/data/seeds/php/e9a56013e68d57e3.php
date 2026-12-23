<?php

class Test {
    public function __TOSTRING() {
        return "foo";
    }
}

var_dump(new Test instanceof Stringable);
var_dump((new ReflectionClass(Test::class))->getInterfaceNames());
var_dump((string) new Test);

?>
