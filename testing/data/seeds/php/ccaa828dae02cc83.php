<?php
function test1() {
    $x = "a";
    $a[$x . "b"] = 0;
    $a[$x . "b"] += 2;
    var_dump($a);
}
test1();

function false_to_array($a) {
    $a[2] += 1;
    return $a;
}
function false_to_array_append($a) {
    $a[] += 1;
    return $a;
}
function false_to_array_invalid_index($a) {
    var_dump($a[[]] += 1);
    return $a;
}
function false_to_array_nested($a) {
    $a[2][3] += 1;
    return $a;
}
function false_to_array_nested_append($a) {
    $a[][] += 1;
    return $a;
}
function false_to_array_nested_invalid_index($a) {
    $a[[]][0] += 1;
    return $a;
}
function modulo_string($a) {
    $a[] %= "";
}

false_to_array(false);
false_to_array_append(false);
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
try {
    var_dump(modulo_string([]));
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

?>
