<?php
set_error_handler(function($errno, $errstr) {
    throw new ErrorException($errstr);
});
function test() {
    return [null => 1, "a" => 2, "b" => 3];
}
try {
    test();
} catch (ErrorException $e) {
    echo $e->getMessage(), "\n";
}
?>
