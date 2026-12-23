<?php
function test() {
    try {
        "foo\0bar"();
    } catch (Error $e) {
        echo $e::class, ': ', addcslashes($e->getMessage(), "\0"), "\n";
    }
}

test();
?>
