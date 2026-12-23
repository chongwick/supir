<?php
class Node
{
    public $next;
}
$firstNode = new Node();
$node = $firstNode;
for ($i = 0; $i < 30000; $i++) {
    $newNode = new Node();
    $node->next = $newNode;
    $node = $newNode;
}

try {
    serialize($firstNode);
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

while ($next = $firstNode->next) {
    $firstNode->next = $next->next;
}

?>
