<?php

function isset_1() {
    $cv = -1;
    return isset("abc"[$cv]);
}

function isset_2() {
    $cv = -2;
    return isset("abc"[$cv]);
}

function isset_3() {
    $cv = -3;
    return isset("abc"[$cv]);
}

function isset_4() {
    $cv = -4;
    return isset("abc"[$cv]);
}

function isset0() {
    $cv = 0;
    return isset("abc"[$cv]);
}

function isset1() {
    $cv = 1;
    return isset("abc"[$cv]);
}

function isset2() {
    $cv = 2;
    return isset("abc"[$cv]);
}

function isset3() {
    $cv = 3;
    return isset("abc"[$cv]);
}

function empty_1() {
    $cv = -1;
    return empty("abc"[$cv]);
}

function empty_2() {
    $cv = -2;
    return empty("abc"[$cv]);
}

function empty_3() {
    $cv = -3;
    return empty("abc"[$cv]);
}

function empty_4() {
    $cv = -4;
    return empty("abc"[$cv]);
}

function empty0() {
    $cv = 0;
    return empty("abc"[$cv]);
}

function empty1() {
    $cv = 1;
    return empty("abc"[$cv]);
}

function empty2() {
    $cv = 2;
    return empty("abc"[$cv]);
}

function empty3() {
    $cv = 3;
    return empty("abc"[$cv]);
}

function empty_special_case() {
    $cv = 1;
    return empty("a0c"[$cv]);
}

var_dump(isset0());
var_dump(isset1());
var_dump(isset2());
var_dump(isset3());
var_dump(isset_1());
var_dump(isset_2());
var_dump(isset_3());
var_dump(isset_4());

var_dump(empty0());
var_dump(empty1());
var_dump(empty2());
var_dump(empty3());
var_dump(empty_1());
var_dump(empty_2());
var_dump(empty_3());
var_dump(empty_4());
var_dump(empty_special_case());

?>
