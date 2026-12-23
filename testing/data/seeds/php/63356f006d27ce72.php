<?php
function foo($errno, $errstr, $errfile, $errline) {
    echo "Warning: $errstr\n";
}
set_error_handler('foo');
$foo = function() {
};
try {
    var_dump($foo->a);
} catch (Throwable $ex) {
    echo $ex::class, ': ', $ex->getMessage(), "\n";
}
?>
