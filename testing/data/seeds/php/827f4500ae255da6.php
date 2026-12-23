<?php
    $strings = array('into', 'info', 'inf', 'infinity', 'infin', 'inflammable');
    foreach ($strings as $v) {
        try {
            echo ($v+0)."\n";
        } catch (\TypeError $e) {
            echo $e::class, ': ', $e->getMessage(), PHP_EOL;
        }
    }
?>
