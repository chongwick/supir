<?php
class Node {
    public $next;
}

$firstNode = new Node();
$node = $firstNode;

for ($i = 0; $i < 50000; $i++) {
    $newNode = new Node();
    $node->next = $newNode;
    $node = $newNode;
}

$buffer = '';
ob_start(function ($chunk) use (&$buffer) {
    $buffer .= $chunk;
    $buffer = preg_replace('(\s*object\(Node\)#\d+ \(\d+\) \{\s*)', '', $buffer);
    $buffer = preg_replace('(\s*\["next"\]=>\s*)', '', $buffer);
    $buffer = preg_replace('(\s*\}\s*)', '', $buffer);
});
var_dump($firstNode);
ob_end_flush();
echo $buffer;

while ($next = $firstNode->next) {
    $firstNode->next = $next->next;
}
?>
