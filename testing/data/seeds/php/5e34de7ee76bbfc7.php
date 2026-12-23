<?php
call_user_func(function () {
    $x = new SplFixedArray(1);
    $x[0] = $x;
    var_export($x); echo "\n";
    debug_zval_dump($x); echo "\n";
});
?>
