<?php

class obj extends SplFixedArray{
    public function offsetSet($offset, $value): void {
        var_dump($offset);
    }
}

$obj = new obj;

$obj[]=2;
$obj[]=2;
$obj[]=2;

?>
