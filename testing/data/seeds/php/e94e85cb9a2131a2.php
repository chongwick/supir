<?php
spl_autoload_register(function ($name) {
    echo "In autoload($name)\n";
});

var_dump(method_exists('UndefC', 'func'));

echo "Done";
?>
