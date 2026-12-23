<?php

$_ENV = [];
$_SERVER = ['foo' => ['bar' => ['baz' => 'qux']]];

array_walk_recursive($_SERVER, function($value, $key) {
    // NOP
});

phpinfo(INFO_VARIABLES);
?>
