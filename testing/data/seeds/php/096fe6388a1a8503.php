<?php

class C {
    public $prop = 0;
}

function test($array) {
    $c = new C;
    foreach ($array as $c->prop) {
        $c->prop++;
    }
}

$element = 0;
$array = [&$element, &$element];
test($array);
test($array);
var_dump($element);

?>
