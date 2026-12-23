<?php

class Holder {
    public $untyped = 0;
    public int $typed = 0;
}

class Target {
    public $untyped = 0;
    public int $typed = 0;
}

function untyped() {
    $h = new Holder;
    $t = new Target;
    $h->untyped = &$t->untyped;
    $h->untyped = 5;
    var_dump($t->untyped);
}

function typed() {
    $h = new Holder;
    $t = new Target;
    $h->typed = &$t->typed;
    $h->typed = 5;
    var_dump($t->typed);
}

untyped();
typed();

?>
