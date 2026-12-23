<?php

$result = array_reduce([1, 2, 3], function ($acc, $val) {
    debug_zval_dump($acc);
    $acc[] = $val;
    return $acc;
}, []);

debug_zval_dump($result);

?>
