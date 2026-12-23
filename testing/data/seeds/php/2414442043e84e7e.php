<?php

/* Testing Error Conditions */
echo "*** Testing Error Conditions ***\n";

/* Invalid second argument ( only 0-6 is valid) */
$arr = array(1);

try {
    var_dump( extract($arr, -1) );
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

try {
    var_dump( extract($arr, 7 , "wddr") );
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

/* Two Arguments, second as prefix but without prefix string as third argument */
try {
    var_dump( extract($arr,EXTR_PREFIX_IF_EXISTS) );
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

?>
