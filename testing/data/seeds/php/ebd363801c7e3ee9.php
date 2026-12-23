<?php

$heap = new SplMaxHeap();
$heap->insert(100);
$heap->insert(50);
$heap->insert(200);

$serialized_data = $heap->__serialize();
var_dump($serialized_data);

$pq = new SplPriorityQueue();
$pq->insert('data', 10);
$pq->setExtractFlags(SplPriorityQueue::EXTR_DATA);

$pq_data = $pq->__serialize();
var_dump($pq_data);

class CustomHeap extends SplMaxHeap {
    public $flags = 'user_property';
    public $heap_elements = 'user_property';
}

$custom = new CustomHeap();
$custom->insert(42);

$custom_data = $custom->__serialize();
var_dump($custom_data);

?>
