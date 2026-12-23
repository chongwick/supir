<?php

class MyHeap extends SplHeap
{
    public function compare($a,$b): int
    {
        return ($a < $b);
    }

    public function count(): int // override count to force failure
    {
        throw new Exception('Cause count to fail');
        return parent::count();
    }
}


$heap = new MyHeap();
$heap->insert(1);
try {
    count($heap);// refers to MyHeap->count() method
} catch (Exception $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

?>
