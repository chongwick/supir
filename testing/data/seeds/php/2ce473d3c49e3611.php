<?php

function a() {
    $a[] = $b[] = &$a;
    var_dump($a, $b);
}

function b() {
    $a = [];
    $b = [];
    $a[] = $b[] = &$a;
    var_dump($a, $b);
}

function c() {
    $a[] = $b = &$a;
    var_dump($a, $b);
}

function d() {
    $a = $b[] = &$a;
    var_dump($a, $b);
}

a();
b();
c();
d();

?>
