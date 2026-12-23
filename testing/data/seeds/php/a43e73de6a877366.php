<?php
class Test {
    public $prop;
    public int $prop2;
}
function test() {
    $o = new Test;
    $o->prop = $undef;
    var_dump($o->prop);
}
function test2() {
    $o = new Test;
    $o->prop2 = $undef;
}
test();
try {
    test2();
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}
?>
