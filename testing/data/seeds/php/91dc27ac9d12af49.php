<?php
$values = new SplFixedArray(1);
$values->offsetSet(0, new HasDestructor());
$values->offsetSet(0, false);
echo "Done\n";

class HasDestructor {
    public function __destruct() {
        global $values;
        var_dump($values);
        $values->setSize($values->getSize() - 1);
        echo "After reducing size:\n";
        var_dump($values);
    }
}

$values->setSize(5);
$values->offsetSet(4, new HasDestructor());
echo "Done\n";
?>
