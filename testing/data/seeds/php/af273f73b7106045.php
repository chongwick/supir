<?php

class C implements Countable {
    public function count(): int {
        global $c;
        $c = null;
        var_dump($this);
        return 42;
    }
}

$c = new C;
var_dump(count($c));

?>
