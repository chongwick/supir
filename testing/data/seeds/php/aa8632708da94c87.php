<?php

$fn = function() {
    try {
        new stdClass instanceof self;
    } catch (Throwable $e) {
        echo $e::class, ': ', $e->getMessage(), "\n";
    }
};
$fn();

?>
