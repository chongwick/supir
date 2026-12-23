<?php
$heap = new SplMaxHeap();
$heap->insert(['type' => 'array1', 'value' => 10]);
$heap->insert(['type' => 'array2', 'value' => 20]);
$heap->insert(['type' => 'array3', 'value' => 5]);

$serialized = serialize($heap);
echo $serialized . "\n";

$unserialized = unserialize($serialized);
var_dump($unserialized);

class TestObj {
    public $val;
    public function __construct($v) { $this->val = $v; }
}

$heap2 = new SplMaxHeap();
$heap2->insert(new TestObj(30));
$heap2->insert(new TestObj(10));
$heap2->insert(new TestObj(20));

$serialized2 = serialize($heap2);
echo $serialized2 . "\n";

$unserialized2 = unserialize($serialized2);
var_dump($unserialized2);

?>
