<?php

class MyException extends Exception {
    public $m = 'm';
    public $c = 5;

    public function __construct() {
        $this->message = &$this->m;
        $this->code = &$this->c;
    }
}

$e = unserialize(serialize(new MyException()));
var_dump($e->getMessage(), $e->getCode());

?>
