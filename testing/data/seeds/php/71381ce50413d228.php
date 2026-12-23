<?php
try {
    (new SplDoublyLinkedList)->bottom();
} catch (RuntimeException $e) {
    echo $e::class, ': ', $e->getMessage(), PHP_EOL;
}
?>
