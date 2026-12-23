<?php
class Crap extends ArrayObject
{
    public function offsetGet($offset): mixed
    {
        return [random_int(1,1)];
    }
}

$values = ['qux' => 1];

$object = new Crap($values);

var_dump(empty($object['qux']));
?>
