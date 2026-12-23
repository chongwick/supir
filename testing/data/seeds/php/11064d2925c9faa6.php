<?php
set_error_handler(function ($_, $msg) {
    throw new Exception($msg);
});
function test() {
    $x = false;
    $x[0] = $undef;
}
try {
    test();
} catch (Exception $e) {
    echo $e::class, ": ", $e->getMessage(), "\n";
}
?>
