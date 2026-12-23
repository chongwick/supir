<?php

class RealInstance {
    public $_;
}
class Proxy extends RealInstance {
    public function __get($name) {
        return $this->$name;
    }
}
$rc = new ReflectionClass(Proxy::class);
$obj = $rc->newLazyProxy(function () {
    return new RealInstance;
});
var_dump($obj->name);

?>
