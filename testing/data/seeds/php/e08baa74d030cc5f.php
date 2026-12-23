<?php
class C {
    public int $a;
    public function test() {
        var_dump($this->a);
    }
}
$test = new C;
$test->test();
?>
