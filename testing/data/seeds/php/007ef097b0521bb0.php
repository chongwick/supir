<?php

$foo = 'foo';

$bar = null;

switch ($foo) {
default:
case 'foo':
    if ($bar) {
        echo 'true';
    } else {
        echo 'false';
    }
}
?>
