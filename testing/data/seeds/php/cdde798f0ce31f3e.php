<?php
function test_new($class) {
    new $class;
}

function test_static_call() {
    ("foo\0bar")::method();
}

foreach ([fn() => test_new("foo\0bar"), test_static_call(...)] as $fn) {
    try {
        $fn();
    } catch (Error $e) {
        echo $e::class, ': ', addcslashes($e->getMessage(), "\0"), "\n";
    }
}
?>
