<?php

class RealInstance {
    public $_;
}
class Proxy extends RealInstance {
    public function __unset($name) {
        unset($this->$name);
    }
}
$rc = new ReflectionClass(Proxy::class);
$obj = $rc->newLazyProxy(function () {
    return new RealInstance;
});
unset($obj->name);

var_dump($obj);

?>
