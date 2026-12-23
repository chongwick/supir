<?php

class RealInstance {
    public $_;
    public function __get($name) {
        printf("%s::%s\n", static::class, __FUNCTION__);
    }
}
class Proxy extends RealInstance {
    public function __isset($name) {
        printf("%s::%s\n", static::class, __FUNCTION__);
        return isset($this->$name['']);
    }
}
$rc = new ReflectionClass(Proxy::class);
$obj = $rc->newLazyProxy(function () {
    return new RealInstance;
});
var_dump(isset($obj->name['']));

?>
