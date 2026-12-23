<?php
call_user_func(function () {
    $x = new SplFixedArray(4);
    $x[0] = NAN; // Test NAN just in case this check is incorrectly refactored to use zend_is_identical
    $x[1] = 0.0;
    $x[2] = $x;
    $x[3] = $x;
    var_export($x);
    echo "\n";
    $x[1] = -0.0;
    debug_zval_dump($x);
});
?>
