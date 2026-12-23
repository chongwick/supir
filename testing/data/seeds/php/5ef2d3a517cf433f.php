<?php
function foo() {
    $var[] = 1;
    var_dump($var);
}
foo();

function foo1() {
    $var1[] = true;
    var_dump($var1);
}
foo1();

function foo2() {
    $var2[] = array();
    var_dump($var2);
}
foo2();

function foo3() {
    $array = array(PHP_INT_MAX => "dummy");
    try {
        $array[] = array();
    } catch (Throwable $e) {
        echo $e::class, ': ', $e->getMessage(), "\n";
    }

    $array = new ArrayObject();
    $array[index()] = 1;
    $array[offset()] = 2;

    var_dump($array);
}
foo3();

function index() {
    return 2;
}

function offset() {
    return "a";
}

function foo4() {
    $array = array();
    $array[] = array();
    $array[0][] = 1;
    $array[0][1] = 1;
    var_dump($array);

    try {
        $array[function() {}] = 2;
    } catch (Throwable $e) {
        echo $e::class, ': ', $e->getMessage(), "\n";
    }
    var_dump($array);

    $array2[][] = 3;
    var_dump($array);
}
foo4();

function foo5() {
    $a = 1;
    try {
        $a[2] = 1;
    } catch (Throwable $e) {
        echo $e::class, ': ', $e->getMessage(), "\n";
    }
    return $a;
}
var_dump(foo5());

function false_to_array($a) {
    var_dump($a[2] = 1);
    return $a;
}
function false_to_array_append($a) {
    var_dump($a[] = 1);
    return $a;
}
function false_to_array_invalid_index($a) {
    var_dump($a[[]] = 1);
    return $a;
}
function false_to_array_nested($a) {
    var_dump($a[2][3] = 1);
    return $a;
}
function false_to_array_nested_append($a) {
    var_dump($a[][] = 1);
    return $a;
}
function false_to_array_nested_invalid_index($a) {
    var_dump($a[[]][0] = 1);
    return $a;
}
var_dump(false_to_array(false));
var_dump(false_to_array_append(false));
try {
    var_dump(false_to_array_invalid_index(false));
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}
var_dump(false_to_array_nested(false));
var_dump(false_to_array_nested_append(false));
try {
    var_dump(false_to_array_nested_invalid_index(false));
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

function array_access_undef() {
    $ao = new ArrayObject;
    $ao[0] = $undef;
    var_dump($ao[0]);
}

array_access_undef();
?>
