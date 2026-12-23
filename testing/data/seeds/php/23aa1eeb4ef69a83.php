<?php
function test()
{
    $success = true;
    $success = $success AND true;
    return $success;
}

var_dump(test());
?>
