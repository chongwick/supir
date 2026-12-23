<?php
try {
    $dll = new SplDoublyLinkedList();
    var_dump($dll->add(12,'Offset 12 should not exist'));
} catch (OutOfRangeException $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}
?>
