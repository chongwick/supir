<?php

class MyArrayObject extends ArrayObject {
    private $unused = 123;
    public function __construct(array $array)
    {
        parent::__construct($array, 1);
    }
}

class MySplDoublyLinkedList extends SplDoublyLinkedList {
    private $unused = 123;
}

class MySplObjectStorage extends SplObjectStorage {
    private $unused = 123;
}

$x = new MyArrayObject([]);
var_dump($x->__serialize());

$x = new MySplDoublyLinkedList();
var_dump($x->__serialize());

$x = new MySplObjectStorage();
var_dump($x->__serialize());

?>
