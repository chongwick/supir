<?php
set_error_handler(function ($_, $msg) {
    echo $msg, "\n";
    if (str_starts_with($msg, 'Undefined variable')) {
        $GLOBALS['x'] = 1;
    }
});
function test() {
    global $x;
    $x = false;
    $x[0] = $undef;
}
test();
var_dump($x);
?>
