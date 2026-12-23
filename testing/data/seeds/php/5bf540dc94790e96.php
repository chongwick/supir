<?php

$fn = function() {
    $str = "foo";
    try {
        self::${$str . "bar"};
    } catch (Throwable $e) {
        echo $e::class, ': ', $e->getMessage(), "\n";
    }
    try {
        unset(self::${$str . "bar"});
    } catch (Throwable $e) {
        echo $e::class, ': ', $e->getMessage(), "\n";
    }
    try {
        isset(self::${$str . "bar"});
    } catch (Throwable $e) {
        echo $e::class, ': ', $e->getMessage(), "\n";
    }
    try {
        self::{$str . "bar"}();
    } catch (Throwable $e) {
        echo $e::class, ': ', $e->getMessage(), "\n";
    }
};
$fn();

?>
