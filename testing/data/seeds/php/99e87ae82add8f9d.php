<?php

function unserialize_cb_original($name)
{
    ini_set('unserialize_callback_func', 'unserialize_cb_changed');
}

function unserialize_cb_changed($name)
{
}

ini_set('unserialize_callback_func', 'unserialize_cb_original');

unserialize('O:3:"FOO":0:{}');

var_dump(ini_get('unserialize_callback_func'));

ini_restore('unserialize_callback_func');

var_dump(ini_get('unserialize_callback_func'));

?>
