<?php
testString();
function testString()
{
    $token = "ABC";
    $lengthBytes = strlenb($token);
    var_dump($lengthBytes == 0);
}

function strlenb() { return call_user_func_array("strlen", func_get_args()); }
?>
