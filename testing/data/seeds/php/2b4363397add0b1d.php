<?php

$obj = new class {
    public function make(): Closure {
        return function () {};
    }
};

$r = new ReflectionFunction($obj->make());
echo $r;
var_dump( $r->getName() );

?>
