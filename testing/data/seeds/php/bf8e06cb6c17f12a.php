<?php
spl_autoload_register(function ($name) {
    echo "in autoload($name)\n";
});

ini_set('unserialize_callback_func','check');

function check($name) {
    echo "in check($name)\n";
}

$o = unserialize('O:3:"FOO":0:{}');

var_dump($o);

echo "Done";
?>
