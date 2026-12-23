<?php
class Test {
    public $prop;
    public function &__get($name) {
        return $this->prop;
    }
}
function test() {
    $obj = new Test;
    $obj->x->y = 1;
}
function test2() {
    $obj = new Test;
    $obj->x->y += 1;
}
try {
    test();
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}
try {
    test2();
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}
?>
