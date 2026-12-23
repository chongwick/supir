<?php

$a = [
    new class {
        function __debugInfo() {
            global $b;
            $b->a = null;
            gc_collect_cycles();
            return [];
        }
    },
];

$b = new stdClass;
$b->a = &$a;

var_dump($b);
?>
