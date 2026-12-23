<?php
set_error_handler(function ($_, $msg) {
    echo $msg, "\n";
    if (str_starts_with($msg, 'Undefined variable')) {
        $GLOBALS['copy'] = debug_backtrace()[1]['args'][0];
    }
});
function test($x) {
    $y = ($x[0] = $undef);
    var_dump($y);
}
test(false);
?>
