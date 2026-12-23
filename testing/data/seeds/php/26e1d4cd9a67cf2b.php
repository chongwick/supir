<?php

class Resurrector
{
    public $closure;
    public $self;

    public function __destruct()
    {
        $GLOBALS['resurrected'] = $this->closure;
    }
}

class Holder
{
    public $obj;
    public $resurrector;
    public $self;
}

$obj = new stdClass();
$obj->victim = new stdClass();

$holder = new Holder();
$resurrector = new Resurrector();
$holder->obj = $obj;
$array = (array) $obj;
$resurrector->closure = function () use ($array) {
    return $array;
};
$holder->resurrector = $resurrector;
$holder->self = $holder;
$resurrector->self = $resurrector;

unset($array, $obj);
gc_collect_cycles();

unset($holder, $resurrector);
gc_collect_cycles();
gc_collect_cycles();

var_dump($resurrected()['victim']);
?>
