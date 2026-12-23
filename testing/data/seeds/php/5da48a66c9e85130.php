<?php

class MyException extends Exception {
    protected $code = 'HY000';
}

$e = unserialize(serialize(new MyException()));
var_dump($e->getCode());

$e = unserialize('O:9:"Exception":1:{s:7:"' . "\0*\0" . 'code";a:0:{}}');
var_dump($e->getCode());

?>
