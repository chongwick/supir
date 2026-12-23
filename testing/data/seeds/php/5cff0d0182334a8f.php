<?php

class CustomHeap extends SplMaxHeap {
    public $flags = 'user_flags_property';
    public $heap_elements = 'user_heap_elements_property';
    public $custom_prop = 'custom_value';
    protected $protected_prop = 'protected_value';
    private $private_prop = 'private_value';
}

$heap = new CustomHeap();
$heap->flags = 'modified_user_flags';
$heap->heap_elements = 'modified_user_elements';
$heap->custom_prop = 'modified_custom';

$heap->insert(100);
$heap->insert(50);
$heap->insert(200);

$serialized = serialize($heap);
echo $serialized . "\n";
$unserialized = unserialize($serialized);
var_dump($unserialized);

class CustomPriorityQueue extends SplPriorityQueue {
    public $flags = 'user_flags_property';
    public $heap_elements = 'user_heap_elements_property';
    public $custom_data = 'custom_data_value';
    protected $protected_priority = 'protected_priority_value';
}

$pq = new CustomPriorityQueue();
$pq->flags = 'modified_user_flags';
$pq->heap_elements = 'modified_user_elements';
$pq->custom_data = 'modified_custom_data';

$pq->insert('low_priority', 1);
$pq->insert('high_priority', 10);
$pq->insert('medium_priority', 5);

$pq->setExtractFlags(SplPriorityQueue::EXTR_BOTH);

$serialized_pq = serialize($pq);
echo $serialized_pq . "\n";
$unserialized_pq = unserialize($serialized_pq);
var_dump($unserialized_pq);

?>
