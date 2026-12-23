<?php
try {
    $dll = new SplDoublyLinkedList();
    var_dump($dll->add([],2));
} catch (TypeError $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}
?>
