<?php

function test() {}

preg_replace_callback('/a/', function($matches) {
    preg_replace_callback('/x/', function($matches) {
        function test() {} // Trigger a fatal error.
        return 'y';
    }, 'x');
    return 'b';
}, 'a');

?>
