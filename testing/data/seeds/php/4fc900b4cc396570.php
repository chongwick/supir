<?php
$heap = new SplMinHeap();
$heap->insert(['name' => 'Alice', 'nested' => ['age' => 25, 'city' => 'NYC']]);
$heap->insert(['name' => 'Bob', 'nested' => ['age' => 30, 'city' => 'LA']]);
$heap->insert(['name' => 'Charlie', 'nested' => ['age' => 35, 'city' => 'SF']]);

$serialized = serialize($heap);
echo $serialized . "\n";

$unserialized = unserialize($serialized);
var_dump($unserialized);

?>
