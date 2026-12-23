<?php

$closure_without_bounds = fn () => 0;

$rf = new ReflectionFunction($closure_without_bounds);
echo (string) $rf;

$global = "";
$closure_with_bounds = function() use($global) {
    static $counter = 0;
    return $counter++;
};

$rf = new ReflectionFunction($closure_with_bounds);
echo (string) $rf;

?>
