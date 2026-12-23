<?php

register_shutdown_function(function () {
    echo "Shutdown function called\n";
});

function test() {
    $a = str_repeat('a', 3 * 1024 * 1024);
    $b = $a . $a;
    echo "Done\n";
}

test();

?>
