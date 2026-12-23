<?php

// Test SplMaxHeap empty
$heap = new SplMaxHeap();
$s = serialize($heap);
echo $s . "\n";
var_dump(unserialize($s));

// Test SplMaxHeap with data  
$heap = new SplMaxHeap();
$heap->insert(100);
$heap->insert(50);
$heap->insert(200);
$s = serialize($heap);
echo $s . "\n";
$unserialized = unserialize($s);
var_dump($unserialized);

// Test SplMinHeap
$min = new SplMinHeap();
$min->insert(30);
$min->insert(10);
$min->insert(20);
$s = serialize($min);
echo $s . "\n";
var_dump(unserialize($s));

// Test SplPriorityQueue empty
$pq = new SplPriorityQueue();
$s = serialize($pq);
echo $s . "\n";
var_dump(unserialize($s));

// Test SplPriorityQueue with data
$pq = new SplPriorityQueue();
$pq->insert('low', 1);
$pq->insert('high', 10);
$pq->insert('medium', 5);
$pq->setExtractFlags(SplPriorityQueue::EXTR_BOTH);
$s = serialize($pq);
echo $s . "\n";
var_dump(unserialize($s));

?>
