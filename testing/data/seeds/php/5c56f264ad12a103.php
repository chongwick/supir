<?php

class C {
    // Something that emits a warning so it can't be folded at compile time
    public mixed $b = 340282366920938463454151235394913%435650;
}
$o = (new ReflectionClass(C::class))->newLazyGhost(function ($obj) {});
var_dump($o->b);

?>
