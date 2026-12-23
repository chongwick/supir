<?php

class myHeap extends SplHeap
{
    public function compare($v1, $v2): int
    {
        throw new Exception('');
    }
}

$heap = new myHeap();
var_dump($heap->current());

?>
