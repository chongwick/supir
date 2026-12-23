<?php
try {
    (new SplDoublyLinkedList)->top();
} catch (RuntimeException $e) {
    echo $e::class, ': ', $e->getMessage(), PHP_EOL;
}
?>
