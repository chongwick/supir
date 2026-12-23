<?php

register_shutdown_function(function () {
    $error = error_get_last();
    error_clear_last();
    echo $error['message'], "\n";
});

function test() {
    $a = [];
    while (true) {
        $a[] = str_repeat('a', 1024);
    }
}

test();

?>
