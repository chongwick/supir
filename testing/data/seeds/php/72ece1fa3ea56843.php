<?php

class C {
    public int $prop = 0;
}

function test() {
    foreach ([new C()] as $c) {
        break;
    }

    echo $c->prop, "\n";
}

test();
test();

?>
