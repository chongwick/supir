<?php
$list = new SplDoublyLinkedList();
$list->setIteratorMode(SplDoublyLinkedList::IT_MODE_FIFO | SplDoublyLinkedList::IT_MODE_KEEP);
echo $list->getIteratorMode(), "\n";
$list->setIteratorMode(SplDoublyLinkedList::IT_MODE_LIFO);
echo $list->getIteratorMode(), "\n";
?>
