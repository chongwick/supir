<?php
register_shutdown_function(function () {
    echo "Shutdown function called\n";
    $a = str_repeat('a', 6 * 1024 * 1024);
    $GLOBALS['b'] = $a . $a;
});
?>
