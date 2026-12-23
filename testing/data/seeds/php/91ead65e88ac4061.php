<?php
$a = new class {
    public int $foo = 0;

    function &__get($x) {
        return $this->foo;
    }

    function __set($x, $y) {
        echo "set($y)\n";
    }
};

--$a->x->y;
?>
DONE
