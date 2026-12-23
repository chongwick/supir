<?php

var_dump(unserialize('a:2:{i:0;C:7:"Missing":4:{abcd}i:1;s:4:"tail";}'));

function callback(string $class): void
{
    echo __FUNCTION__, "($class)\n";
}

ini_set('unserialize_callback_func', 'callback');

var_dump(unserialize('C:7:"Missing":4:{abcd}'));
?>
