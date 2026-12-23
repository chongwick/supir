<?php

$dllist = new SplDoublyLinkedList();
$dllist->push(new stdClass);
var_dump($s = serialize($dllist));
var_dump(unserialize($s));

?>
