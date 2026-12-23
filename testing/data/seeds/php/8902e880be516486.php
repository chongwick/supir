<?php
$queue = new SplPriorityQueue();
$queue->setExtractFlags(SplPriorityQueue::EXTR_BOTH);

$array1 = ['name' => 'John', 'hobbies' => ['reading', 'gaming']];
$queue->insert($array1, 10);

class TestClass {
    public $prop = 'test';
}
$obj1 = new TestClass();
$queue->insert($obj1, 15);

$queue->insert(3.14159, 12);
$queue->insert(true, 20);
$queue->insert(null, 3);

$serialized = serialize($queue);
echo $serialized . "\n";

$unserialized = unserialize($serialized);
var_dump($unserialized);

$queue2 = new SplPriorityQueue();
$queue2->setExtractFlags(SplPriorityQueue::EXTR_PRIORITY);
$queue2->insert("data", 42);

$serialized2 = serialize($queue2);
echo $serialized2 . "\n";

$unserialized2 = unserialize($serialized2);
var_dump($unserialized2);

?>
