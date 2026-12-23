<?php

register_shutdown_function(function () {
    ob_start(function ($input) {
        echo "bar";
        return strtoupper($input);
    });
});

ob_start(function () {
    ob_start();
}, 1);

echo "foo";

?>
