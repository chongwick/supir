<?php
class A
{
    public function __sleep() {
        return 1;
    }
}


serialize(new A());

class B
{
    public function __sleep() {
        return [1];
    }
}


serialize(new B());
?>
Done
