<?php
function test_scalar() {
    $x = 1;
    try {
        try {
            return true ? 1.5 : 2.5;
        } finally {
            undef_fn();
        }
    } catch (Throwable $e) {
        echo $e::class, ': ', $e->getMessage(), "\n";
    }
    return "fallback";
}

function test_refcounted() {
    $x = 1;
    try {
        try {
            return true ? "returned" : "other";
        } finally {
            undef_fn();
        }
    } catch (Throwable $e) {
        echo $e::class, ': ', $e->getMessage(), "\n";
    }
    return "fallback";
}

var_dump(test_scalar());
var_dump(test_refcounted());
?>
