<?php
class CustomHeap extends SplMaxHeap {
    public $field = 0;
}
$heap = new CustomHeap();
$data = $heap->__serialize();
var_dump($data);

class CustomPriorityQueue extends SplPriorityQueue {
    public $field = 0;
}
$pqueue = new CustomPriorityQueue();
$data = $pqueue->__serialize();
var_dump($data);
?>
