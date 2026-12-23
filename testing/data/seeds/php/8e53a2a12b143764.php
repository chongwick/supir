<?php
class Unconstructed extends SplFixedArray {
    public function __construct() {
        /* deliberately does not call parent::__construct() */
    }
}

$a = new Unconstructed();
echo "initial: ", $a->getSize(), "\n";

$a->setSize(3);
echo "after setSize(3): ", $a->getSize(), "\n";

$a[0] = "x";
$a[2] = "z";
var_dump($a->toArray());

$a->setSize(1);
echo "after setSize(1): ", $a->getSize(), "\n";

$a->setSize(0);
echo "after setSize(0): ", $a->getSize(), "\n";

/* Deferred initialisation: calling the parent constructor later still works. */
class LateInit extends SplFixedArray {
    public function __construct() {
    }
    public function init(int $size): void {
        parent::__construct($size);
    }
}
$b = new LateInit();
$b->init(2);
echo "deferred parent::__construct(2): ", $b->getSize(), "\n";

/* Cloning one of these must also yield a resizable array. */
$c = clone new Unconstructed();
$c->setSize(2);
echo "clone then setSize(2): ", $c->getSize(), "\n";
?>
