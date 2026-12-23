<?php

#[AllowDynamicProperties]
class RealInstance {
    public $_;
}
class Proxy extends RealInstance {
    public function __set($name, $value) {
        $this->$name = $value;
    }
}
$rc = new ReflectionClass(Proxy::class);
$obj = $rc->newLazyProxy(function () {
    return new RealInstance;
});
$obj->name = 0;

var_dump($obj);

?>
