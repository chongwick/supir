<?php
class KeyVal {
    public $public = "input";
    protected $protected = "hello";
    private $private = "world";
}

$o = new KeyVal();
$nested = new KeyVal();

$o->public = $nested;

// Percent encoded "public[public]=input"
var_dump(http_build_query($o));
?>
