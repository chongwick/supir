<?php

$a = array(4,3,2);

var_dump(call_user_func_array("sort", array($a)));
try {
    var_dump(call_user_func_array("strlen", array($a)));
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}
var_dump(call_user_func("sort", $a));
try {
    var_dump(call_user_func("strlen", $a));
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

echo "Done\n";
?>
