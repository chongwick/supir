<?php
function f1()
{
    echo "f1 called\n";
}

//switch warning on and test return value
var_dump($rao=assert_options(ASSERT_WARNING, 1));
var_dump($r2=assert(0 != 0));
var_dump($r2=assert(0 == 0));

//switch warning on and test return value
var_dump($rao=assert_options(ASSERT_WARNING, 0));
?>
