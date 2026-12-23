<?php

class MyFixedArray extends SplFixedArray {
    public function offsetGet($offset): mixed { var_dump($offset);  return null; }
}

$array = new MyFixedArray(10);
$array[][1] = 10;

?>
